import { Router } from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import {
  listProblems,
  getProblemById,
  createProblem,
  updateProblem,
  deleteProblem,
  resolveProblem,
  unresolveProblem,
} from '../controllers/problems.controller.js';

const router = Router();

// public
router.get('/', listProblems);
router.get('/:id', getProblemById);

// user (must be logged in)
router.post('/', requireAuth, upload.single('image'), createProblem);
router.put('/:id', requireAuth, upload.single('image'), updateProblem);
router.delete('/:id', requireAuth, deleteProblem);

// admin-only resolve (text only)
router.patch('/:id/resolve', requireAuth, requireRole('ADMIN'), resolveProblem);

// optional
router.patch(
  '/:id/unresolve',
  requireAuth,
  requireRole('ADMIN'),
  unresolveProblem,
);

export default router;
