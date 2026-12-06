import express from "express";
import {
  createTask,
  deleteTask,
  getTasksByUserId,
  updateTask,
} from "#db/queries/tasks";
import getUserFromToken from "#middleware/getUserFromToken";
import requireBody from "#middleware/requireBody";
import requireUser from "#middleware/requireUser";

const router = express.Router();
export default router;

router.use(getUserFromToken, requireUser, express.json());

router.post("/", requireBody(["title", "done"]), async (req, res) => {
  const { title, done } = req.body;
  const task = await createTask(title, done, req.user.id);
  res.status(201).send(task);
});

router.get("/", async (req, res) => {
  const tasks = await getTasksByUserId(req.user.id);
  res.send(tasks);
});

router.put("/:id", requireBody(["title", "done"]), async (req, res) => {
  const { title, done } = req.body;
  const task = await updateTask(req.params.id, title, done, req.user.id);
  if (!task) return res.status(403).send("Forbidden");

  res.send(task);
});

router.delete("/:id", async (req, res) => {
  const deleted = await deleteTask(req.params.id, req.user.id);
  if (!deleted) return res.status(403).send("Forbidden");

  res.status(204).end();
});
