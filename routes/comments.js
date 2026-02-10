const express = require("express");
const { ObjectId } = require("mongodb");
const router = express.Router();

router.post("/", async (req, res) => {
  const { text, taskId, userId } = req.body;
  if (!text || !taskId || !userId)
    return res.status(400).json({ error: "Missing fields" });

  const comment = {
    text,
    taskId: new ObjectId(taskId),
    userId: new ObjectId(userId),
    createdAt: new Date()
  };

  await req.db.collection("comments").insertOne(comment);
  res.status(201).json(comment);
});

router.get("/", async (req, res) => {
  const filter = {};
  if (req.query.taskId) filter.taskId = new ObjectId(req.query.taskId);

  const comments = await req.db.collection("comments").find(filter).toArray();
  res.json(comments);
});

module.exports = router;


