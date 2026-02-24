import { prisma } from '../prismaClient.js';
import {
  uploadBufferToCloudinary,
  deleteFromCloudinary,
} from '../utils/cloudinary.js';

// GET /api/posts (public)
export const listPosts = async (req, res) => {
  try {
    const { category } = req.query;

    const where = category ? { category } : undefined;

    const posts = await prisma.post.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    res.json({ posts });
  } catch {
    res.status(500).json({ message: 'Failed to fetch posts' });
  }
};

// GET /api/posts/:id (public)
export const getPostById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const post = await prisma.post.findUnique({ where: { id } });
    if (!post) return res.status(404).json({ message: 'Post not found' });

    res.json({ post });
  } catch {
    res.status(500).json({ message: 'Failed to fetch post' });
  }
};

// POST /api/posts (admin, multipart/form-data)
export const createPost = async (req, res) => {
  try {
    const { title, description, category } = req.body;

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

    const post = await prisma.post.create({
      data: {
        title,
        description,
        category: category || 'OTHER',
        imageUrl,
        imagePublicId,
      },
    });

    res.status(201).json({ post });
  } catch {
    res.status(500).json({ message: 'Create post failed' });
  }
};

// PUT /api/posts/:id (admin, multipart/form-data)
export const updatePost = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const existing = await prisma.post.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ message: 'Post not found' });

    const { title, description, category } = req.body;

    const data = {
      ...(title !== undefined ? { title } : {}),
      ...(description !== undefined ? { description } : {}),
      ...(category !== undefined ? { category } : {}),
    };

    // If a new image is provided: upload new + delete old
    if (req.file?.buffer) {
      const uploaded = await uploadBufferToCloudinary(req.file.buffer);

      data.imageUrl = uploaded.url;
      data.imagePublicId = uploaded.publicId;

      if (existing.imagePublicId) {
        await deleteFromCloudinary(existing.imagePublicId);
      }
    }

    const post = await prisma.post.update({
      where: { id },
      data,
    });

    res.json({ post });
  } catch {
    res.status(500).json({ message: 'Update post failed' });
  }
};

// DELETE /api/posts/:id (admin)
export const deletePost = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const existing = await prisma.post.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ message: 'Post not found' });

    await prisma.post.delete({ where: { id } });

    if (existing.imagePublicId) {
      await deleteFromCloudinary(existing.imagePublicId);
    }

    res.json({ message: 'Post deleted' });
  } catch {
    res.status(500).json({ message: 'Delete post failed' });
  }
};
