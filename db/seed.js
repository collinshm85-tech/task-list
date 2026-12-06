import db from "#db/client";

import { createTask } from "#db/queries/tasks";
import { createUser } from "#db/queries/users";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const user = await createUser("student", "password");

  await createTask("Read the assignment", true, user.id);
  await createTask("Build the task list", false, user.id);
  await createTask("Run the tests", false, user.id);
}
