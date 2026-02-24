import { Router } from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import {
  listPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} from '../controllers/posts.controller.js';

const router = Router();

router.get('/', listPosts);
router.get('/:id', getPostById);

router.post(
  '/',
  requireAuth,
  requireRole('ADMIN'),
  upload.single('image'),
  createPost,
);

router.put(
  '/:id',
  requireAuth,
  requireRole('ADMIN'),
  upload.single('image'),
  updatePost,
);

router.delete('/:id', requireAuth, requireRole('ADMIN'), deletePost);

export default router;
