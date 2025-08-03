import { faker } from "@faker-js/faker";
import { db } from "./connection";
import { restaurants, users } from "./schema";

await db.delete(users);
await db.delete(restaurants);

await db.insert(users).values([
  {
    name: faker.person.fullName(),
    email: faker.internet.email(),
    phone: faker.phone.number(),
    role: "customer",
  },
  {
    name: faker.person.fullName(),
    email: faker.internet.email(),
    phone: faker.phone.number(),
    role: "customer",
  },
]);

const [manager] = await db
  .insert(users)
  .values([
    {
      name: faker.person.fullName(),
      email: "luiz@gmail.com",
      phone: faker.phone.number(),
      role: "manager",
    },
  ])
  .returning({
    id: users.id,
  });

await db.insert(restaurants).values([
  {
    name: faker.company.name(),
    description: faker.lorem.paragraph(),
    managerId: manager?.id,
  },
]);

process.exit();
