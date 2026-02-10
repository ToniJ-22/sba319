const express = require("express");
const { ObjectId } = require("mongodb");
const router = express.Router();

router.post("/", async (req, res) => {
  const { title, userId } = req.body;
  if (!title || !userId)
    return res.status(400).json({ error: "Missing fields" });

  const task = {
    title,
    status: "pending",
    userId: new ObjectId(userId),
    createdAt: new Date()
  };

  const result = await req.db.collection("tasks").insertOne(task);
  res.status(201).json(result);
});

router.get("/", async (req, res) => {
  const filter = {};
  if (req.query.userId) filter.userId = new ObjectId(req.query.userId);

  const tasks = await req.db.collection("tasks").find(filter).toArray();
  res.json(tasks);
});

router.put("/:id", async (req, res) => {
  const result = await req.db.collection("tasks").updateOne(
    { _id: new ObjectId(req.params.id) },
    { $set: req.body }
  );
  res.json(result);
});

router.delete("/:id", async (req, res) => {
  await req.db.collection("tasks").deleteOne({ _id: new ObjectId(req.params.id) });
  res.json({ message: "Task deleted" });
});

module.exports = router;

