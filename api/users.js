import express from "express";
import bcrypt from "bcrypt";
import { createUser, getUserByUsername } from "#db/queries/users";
import { createToken } from "#utils/jwt";

const router = express.Router();
export default router;

router.use(express.json());

router.post("/register", async (req, res) => {
  const { username, password } = req.body ?? {};
  if (!username || !password) {
    return res.status(400).send("Username and password are required.");
  }

  const user = await createUser(username, password);
  res.status(201).send(createToken({ id: user.id }));
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body ?? {};
  if (!username || !password) {
    return res.status(400).send("Username and password are required.");
  }

  const user = await getUserByUsername(username);
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).send("Invalid credentials.");
  }

  res.send(createToken({ id: user.id }));
});
