const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const Post = require('../models/post')
const User = require('../models/model')


const router = express.Router();

//   const authMiddleware = (req, res, next) => {
//   const token = req.headers.authorization?.split(" ")[1];

//   if (!token) return res.status(401).json({ msg: "No token" });

//   const decoded = jwt.verify(token, "NothingSerious");

//   req.userId = decoded.id; // ✅ store user id
//   next();
// };


router.post('/addPost', async (req, res) => {
  try {
    const { name, columnId } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Post name required" });
    }
    const lastPost = await Post.findOne({ columnId })
      .sort({ order: -1 });

    const nextOrder = lastPost ? lastPost.order + 1 : 0;
    const post = await Post.create({
      name,
      columnId,
      order: nextOrder
    });
    console.log(post)
    res.json({
      message: "Post Added",
      post
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



router.get('/getPosts', async (req, res) => {

  try {

    const posts = await Post.find().sort({ columnId: 1, order: 1 })

    res.json({
      posts
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.put('/updateColumn', async (req, res) => {

  try {
    const { postId, columnId } = req.body
    const lastPost = await Post.findOne({ columnId })
      .sort({ order: -1 });

    const newOrder = lastPost ? lastPost.order + 1 : 0;
    const updated = await Post.findByIdAndUpdate(
      postId,
      {
        columnId,
        order: newOrder
      },
      { new: true }
    );

    res.json(updated);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/subTodo/:id', async (req, res) => {

  try {

    const { name } = req.body
    if (!name) return res.status(400).json({ message: 'Name required' })

    const post = await Post.findByIdAndUpdate(req.params.id, {

      $push: {
        subTodo: {
          name,
          status: false
        }
      }

    },
      { new: true }
    )
    res.json(post)


  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/comment/:id', async (req, res) => {

  try {

    const { comment, user } = req.body
    console.log(req.body)
    if (!comment) return res.status(400).json({ message: 'Name required' })

    if (!user) {
      return res.status(400).json({ message: 'User required' });
    }
    const post = await Post.findByIdAndUpdate(req.params.id, {



      $push: {
        comments: {
          user: user,
          comment
        }
      }

    },
      { new: true }
    )
    res.json(post)


  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/comment/like/:postId/:commentId', async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const comment = post.comments.id(req.params.commentId);

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    comment.liked = !comment.liked;

    await post.save();

    res.json(post);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.delete('/subTodo/del/:id/:subId', async (req, res) => {

  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const subTodo = post.subTodo.id(req.params.subId);

    if (!subTodo) {
      return res.status(404).json({ message: "SubTodo not found" });
    }
    subTodo.deleteOne();

    await post.save();
    res.json(post)


  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.put('/checkbox/:id/:idd', async (req, res) => {

  try {

    const { val } = req.body

    const post = await Post.findById(req.params.id)
    if (!post) {
      return res.status(404).json({ message: "Post not found" })
    }

    const sub = post.subTodo.id(req.params.idd)

    if (!post.subTodo) {
      return res.status(400).json({ message: "No subtodos found" })
    }

    if (!sub) return res.status(400).json({ message: 'something went wrong' })

    sub.status = val;
    await post.save()
    res.json(post)


  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/desc/:id', async (req, res) => {

  try {

    const { desc } = req.body

    const post = await Post.findById(req.params.id)

    if (!post) {
      return res.status(404).json({ message: "Post not found" })
    }

    console.log(desc)
    post.desc = desc;
    await post.save()
    res.json(post)


  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.put('/update/:id', async (req, res) => {

  try {

    const { desc, name } = req.body
    
    if (name=== '') return

    const post = await Post.findById(req.params.id)

    if (!post) {
      return res.status(404).json({ message: "Post not found" })
    }

    // console.log(desc)
    if (desc !== "") {
      post.desc = desc;
      post.name = name
    }else{
      post.name = name

    }
    await post.save()
    res.json(post)


  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});




router.delete('/delete/:columnId', async (req, res) => {
  try {
    const idd = req.params.columnId;

    const deleted = await Post.findByIdAndDelete(idd);
    res.send(deleted)

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.put("/reorder", async (req, res) => {
  try {
    const { updates } = req.body;

    for (const item of updates) {
      await Post.findByIdAndUpdate(item.id, { order: item.order })
    }

    res.json({ message: "Cards reordered" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router