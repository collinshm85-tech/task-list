import db from "#db/client";

export async function createTask(title, done, userId) {
  const { rows } = await db.query(
    "INSERT INTO tasks (title, done, user_id) VALUES ($1, $2, $3) RETURNING *",
    [title, done, userId],
  );
  return rows[0];
}

export async function getTasksByUserId(userId) {
  const { rows } = await db.query(
    "SELECT * FROM tasks WHERE user_id = $1 ORDER BY id",
    [userId],
  );
  return rows;
}

export async function updateTask(id, title, done, userId) {
  const { rows } = await db.query(
    "UPDATE tasks SET title = $1, done = $2 WHERE id = $3 AND user_id = $4 RETURNING *",
    [title, done, id, userId],
  );
  return rows[0];
}

export async function deleteTask(id, userId) {
  const { rowCount } = await db.query(
    "DELETE FROM tasks WHERE id = $1 AND user_id = $2",
    [id, userId],
  );
  return rowCount;
}
