const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const Colum = require('../models/colum')


const router = express.Router();

  const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) return res.status(401).json({ msg: "No token" });

  const decoded = jwt.verify(token, "NothingSerious");

  req.userId = decoded.id; // ✅ store user id
  next();
};


router.post('/addCol', authMiddleware, async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Column name required" });
    }

    const count = await Colum.countDocuments({userId:req.userId});

    const col = await Colum.create({
      name,
      userId: req.userId,
      order:count
    });

    res.json({
      message: "Column created",
      col
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



router.get('/getCol',authMiddleware, async (req, res) => {

    // const { name } = req.body;
try {
    const cols = await Colum.find({userId:req.userId}).sort({ order: 1 });

    res.json({
      message: "Columns fetched",
      cols
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.delete('/delete/:columnId', async (req, res) => {
    try {
        // const {postId , columnId} = req.body
        const idd = req.params.columnId;
    
    const deleted = await Colum.findByIdAndDelete(idd);
    res.send(deleted)

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.put('/colUpdate/:columnId', async (req, res) => {
    try {
        const {name} = req.body
        const idd = req.params.columnId;
    
    const updated = await Colum.findByIdAndUpdate(idd,{name});
    res.send(updated)

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



router.put("/reorder", async (req, res) => {
  try {
    const { columns } = req.body;

     await Promise.all(
      columns.map((col) =>
        Colum.findByIdAndUpdate(col.id, {
          order: col.order
        })
      )
    );


    res.json({ message: "Columns reordered" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router