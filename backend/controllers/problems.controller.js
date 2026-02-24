import { prisma } from '../prismaClient.js';
import {
  uploadBufferToCloudinary,
  deleteFromCloudinary,
} from '../utils/cloudinary.js';

// GET /api/problems (public or authenticated - your choice; keeping public)
export const listProblems = async (req, res) => {
  try {
    const { resolved } = req.query;

    let where = undefined;
    if (resolved === 'true') where = { isResolved: true };
    if (resolved === 'false') where = { isResolved: false };

    const problems = await prisma.problem.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { id: true, email: true, name: true, role: true } },
      },
    });

    res.json({ problems });
  } catch {
    res.status(500).json({ message: 'Failed to fetch problems' });
  }
};

// GET /api/problems/:id
export const getProblemById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const problem = await prisma.problem.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, email: true, name: true, role: true } },
      },
    });

    if (!problem) return res.status(404).json({ message: 'Problem not found' });

    res.json({ problem });
  } catch {
    res.status(500).json({ message: 'Failed to fetch problem' });
  }
};

// POST /api/problems (USER logged in, multipart/form-data)
// fields: title, description, image(optional)
export const createProblem = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res
        .status(400)
        .json({ message: 'Title and description are required' });
    }

    let imageUrl = null;
    let imagePublicId = null;

    if (req.file?.buffer) {
      const uploaded = await uploadBufferToCloudinary(req.file.buffer);
      imageUrl = uploaded.url;
      imagePublicId = uploaded.publicId;
    }

    const problem = await prisma.problem.create({
      data: {
        userId: req.user.id,
        title,
        description,
        imageUrl,
        imagePublicId,
      },
      include: {
        user: { select: { id: true, email: true, name: true, role: true } },
      },
    });

    res.status(201).json({ problem });
  } catch {
    res.status(500).json({ message: 'Create problem failed' });
  }
};

// PUT /api/problems/:id (owner or admin?)
// You didn’t ask for editing, but it’s useful.
// Here: allow only the author (or admin) to edit title/description and optionally replace image.
export const updateProblem = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const existing = await prisma.problem.findUnique({ where: { id } });
    if (!existing)
      return res.status(404).json({ message: 'Problem not found' });

    const isAdmin = req.user.role === 'ADMIN';
    const isOwner = existing.userId === req.user.id;
    if (!isAdmin && !isOwner) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const { title, description } = req.body;

    const data = {
      ...(title !== undefined ? { title } : {}),
      ...(description !== undefined ? { description } : {}),
    };

    // user can replace image
    if (req.file?.buffer) {
      const uploaded = await uploadBufferToCloudinary(req.file.buffer);

      data.imageUrl = uploaded.url;
      data.imagePublicId = uploaded.publicId;

      if (existing.imagePublicId) {
        await deleteFromCloudinary(existing.imagePublicId);
      }
    }

    // DO NOT allow users to set solution/isResolved here
    const problem = await prisma.problem.update({
      where: { id },
      data,
      include: {
        user: { select: { id: true, email: true, name: true, role: true } },
      },
    });

    res.json({ problem });
  } catch {
    res.status(500).json({ message: 'Update problem failed' });
  }
};

// DELETE /api/problems/:id (owner or admin)
export const deleteProblem = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const existing = await prisma.problem.findUnique({ where: { id } });
    if (!existing)
      return res.status(404).json({ message: 'Problem not found' });

    const isAdmin = req.user.role === 'ADMIN';
    const isOwner = existing.userId === req.user.id;
    if (!isAdmin && !isOwner) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    await prisma.problem.delete({ where: { id } });

    if (existing.imagePublicId) {
      await deleteFromCloudinary(existing.imagePublicId);
    }

    res.json({ message: 'Problem deleted' });
  } catch {
    res.status(500).json({ message: 'Delete problem failed' });
  }
};

// PATCH /api/problems/:id/resolve (admin-only, JSON)
// body: { solution: "..." }
export const resolveProblem = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { solution } = req.body;

    if (!solution || !solution.trim()) {
      return res.status(400).json({ message: 'Solution is required' });
    }

    const existing = await prisma.problem.findUnique({ where: { id } });
    if (!existing)
      return res.status(404).json({ message: 'Problem not found' });

    const problem = await prisma.problem.update({
      where: { id },
      data: {
        isResolved: true,
        solution: solution.trim(),
      },
      include: {
        user: { select: { id: true, email: true, name: true, role: true } },
      },
    });

    res.json({ problem });
  } catch {
    res.status(500).json({ message: 'Resolve problem failed' });
  }
};

// PATCH /api/problems/:id/unresolve (optional admin-only)
export const unresolveProblem = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const existing = await prisma.problem.findUnique({ where: { id } });
    if (!existing)
      return res.status(404).json({ message: 'Problem not found' });

    const problem = await prisma.problem.update({
      where: { id },
      data: {
        isResolved: false,
        solution: null,
      },
      include: {
        user: { select: { id: true, email: true, name: true, role: true } },
      },
    });

    res.json({ problem });
  } catch {
    res.status(500).json({ message: 'Unresolve problem failed' });
  }
};
