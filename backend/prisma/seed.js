import bcrypt from "bcryptjs";
import { PrismaClient, Role } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const passwords = {
    admin: await bcrypt.hash("Admin@123", 10),
    owner: await bcrypt.hash("Owner@123", 10),
    user: await bcrypt.hash("User@1234", 10)
  };

  const adminProfiles = [
    { name: "System Administrator Main Account", email: "admin@storeapp.com", address: "123 Admin Street, Platform City" },
    { name: "Operations Administrator Control User", email: "ops.admin@storeapp.com", address: "501 Ops Boulevard, Platform City" }
  ];

  const ownerProfiles = [
    { name: "Primary Store Owner Account User", email: "owner@storeapp.com", address: "89 Market Road, Owner District" },
    { name: "Downtown Retail Owner Primary User", email: "owner2@storeapp.com", address: "151 Downtown Avenue, Retail District" },
    { name: "North Zone Franchise Owner User", email: "owner3@storeapp.com", address: "31 North Ring Road, Franchise Zone" }
  ];

  const userProfiles = [
    { name: "Normal Application User Account", email: "user@storeapp.com", address: "42 User Lane, Community Block" },
    { name: "Customer Experience User Profile One", email: "user1@storeapp.com", address: "10 First Cross, Community Block" },
    { name: "Customer Experience User Profile Two", email: "user2@storeapp.com", address: "11 First Cross, Community Block" },
    { name: "Customer Experience User Profile Three", email: "user3@storeapp.com", address: "12 First Cross, Community Block" },
    { name: "Customer Experience User Profile Four", email: "user4@storeapp.com", address: "13 First Cross, Community Block" },
    { name: "Customer Experience User Profile Five", email: "user5@storeapp.com", address: "14 First Cross, Community Block" },
    { name: "Customer Experience User Profile Six", email: "user6@storeapp.com", address: "15 First Cross, Community Block" }
  ];

  const admins = [];
  for (const profile of adminProfiles) {
    const record = await prisma.user.upsert({
      where: { email: profile.email },
      update: {},
      create: { ...profile, password: passwords.admin, role: Role.ADMIN }
    });
    admins.push(record);
  }

  const owners = [];
  for (const profile of ownerProfiles) {
    const record = await prisma.user.upsert({
      where: { email: profile.email },
      update: {},
      create: { ...profile, password: passwords.owner, role: Role.STORE_OWNER }
    });
    owners.push(record);
  }

  const users = [];
  for (const profile of userProfiles) {
    const record = await prisma.user.upsert({
      where: { email: profile.email },
      update: {},
      create: { ...profile, password: passwords.user, role: Role.USER }
    });
    users.push(record);
  }

  const storeSeeds = [
    { name: "Store One Retail Outlet Main", email: "store-one@shop.com", address: "77 Commerce Street, Retail City", ownerId: owners[0].id },
    { name: "Store Two Downtown Supermarket Hub", email: "store-two@shop.com", address: "88 Commerce Street, Retail City", ownerId: owners[0].id },
    { name: "Store Three Home Essentials Plaza", email: "store-three@shop.com", address: "12 Downtown Plaza, Metro City", ownerId: owners[1].id },
    { name: "Store Four Fashion Corner Central", email: "store-four@shop.com", address: "67 Central Mall Road, Metro City", ownerId: owners[1].id },
    { name: "Store Five Electronics Market Prime", email: "store-five@shop.com", address: "90 Tech Park Lane, Innovation City", ownerId: owners[2].id },
    { name: "Store Six Grocery Family Market", email: "store-six@shop.com", address: "51 Green Street, Garden Town", ownerId: owners[2].id }
  ];

  const stores = [];
  for (const store of storeSeeds) {
    const record = await prisma.store.upsert({
      where: { email: store.email },
      update: {},
      create: store
    });
    stores.push(record);
  }

  for (let u = 0; u < users.length; u += 1) {
    for (let s = 0; s < stores.length; s += 1) {
      const rating = ((u + s) % 5) + 1;
      await prisma.rating.upsert({
        where: { userId_storeId: { userId: users[u].id, storeId: stores[s].id } },
        update: { rating },
        create: { userId: users[u].id, storeId: stores[s].id, rating }
      });
    }
  }

  console.log("Seed completed", {
    admins: admins.length,
    owners: owners.length,
    users: users.length,
    stores: stores.length,
    ratings: users.length * stores.length
  });
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
