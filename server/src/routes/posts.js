import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import Post from '../models/Post.js';
import User from '../models/User.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../../uploads')),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = path.basename(file.originalname, ext).replace(/\W+/g, '-').toLowerCase();
    cb(null, `${Date.now()}-${name}${ext}`);
  },
});
const upload = multer({ storage });

// List feed (latest first)
router.get('/', async (req, res) => {
  const posts = await Post.find({}).populate('author', 'username avatarUrl').sort({ createdAt: -1 }).limit(100).lean();
  res.json(posts);
});

// Create a post with image upload
router.post('/', requireAuth, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Image is required' });
    const imageUrl = `/uploads/${req.file.filename}`;
    const caption = req.body.caption || '';
    const post = await Post.create({ author: req.userId, imageUrl, caption });
    const populated = await post.populate('author', 'username avatarUrl');
    res.status(201).json(populated);
  } catch (e) {
    res.status(500).json({ error: 'Failed to create post', details: e.message });
  }
});

// Like / Unlike
router.post('/:id/like', requireAuth, async (req, res) => {
  const { id } = req.params;
  const post = await Post.findById(id);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  const idx = post.likes.findIndex(u => String(u) === String(req.userId));
  if (idx >= 0) post.likes.splice(idx, 1);
  else post.likes.push(req.userId);
  await post.save();
  const populated = await Post.findById(id).populate('author', 'username avatarUrl').lean();
  res.json(populated);
});

// Comment
router.post('/:id/comment', requireAuth, async (req, res) => {
  const { id } = req.params;
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Text required' });
  const post = await Post.findById(id);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  post.comments.push({ author: req.userId, text });
  await post.save();
  const populated = await Post.findById(id).populate('author', 'username avatarUrl').lean();
  res.json(populated);
});

// User profile posts
router.get('/user/:username', async (req, res) => {
  const user = await User.findOne({ username: req.params.username }).lean();
  if (!user) return res.status(404).json({ error: 'User not found' });
  const posts = await Post.find({ author: user._id }).sort({ createdAt: -1 }).lean();
  res.json({ user: { id: user._id, username: user.username, avatarUrl: user.avatarUrl, bio: user.bio }, posts });
});

export default router;