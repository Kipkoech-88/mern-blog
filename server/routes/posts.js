const express = require('express');
const router = express.Router();
const multer = require('multer');
const Post = require('../models/Post');
const auth = require('../middleware/auth');
const path = require('path');
const fs = require('fs');

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// Create post
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    const { title, body } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : undefined;
    const post = new Post({ title, body, imageUrl, author: req.user._id });
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Read all
router.get('/', async (req, res) => {
  const posts = await Post.find().populate('author', 'username').sort({ createdAt: -1 });
  res.json(posts);
});

// Read one
router.get('/:id', async (req, res) => {
  const post = await Post.findById(req.params.id).populate('author', 'username').populate('comments.author', 'username');
  if (!post) return res.status(404).json({ message: 'Not found' });
  res.json(post);
});

// Update
router.put('/:id', auth, upload.single('image'), async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Not found' });
    if (post.author.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Forbidden' });

    const { title, body } = req.body;
    if (title) post.title = title;
    if (body) post.body = body;
    if (req.file) {
      if (post.imageUrl) {
        const oldPath = path.join(__dirname, '..', post.imageUrl);
        fs.unlink(oldPath, () => {});
      }
      post.imageUrl = `/uploads/${req.file.filename}`;
    }
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Not found' });
  if (post.author.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Forbidden' });
  if (post.imageUrl) {
    const oldPath = path.join(__dirname, '..', post.imageUrl);
    fs.unlink(oldPath, () => {});
  }
  await post.remove();
  res.json({ message: 'Deleted' });
});

// Add comment
router.post('/:id/comments', auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Not found' });
  post.comments.push({ author: req.user._id, content: req.body.content });
  await post.save();
  const populated = await Post.findById(post._id).populate('comments.author', 'username');
  res.json(populated);
});

// Delete comment
router.delete('/:id/comments/:commentId', auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Not found' });
  const comment = post.comments.id(req.params.commentId);
  if (!comment) return res.status(404).json({ message: 'Comment not found' });
  if (comment.author.toString() !== req.user._id.toString() && post.author.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  comment.remove();
  await post.save();
  res.json(post);
});

module.exports = router;
