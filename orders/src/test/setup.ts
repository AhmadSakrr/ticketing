import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";

declare global {
  var signin: () => string[];
}

jest.mock("../nats-wrapper");

let mongo: MongoMemoryServer | undefined;

beforeAll(async () => {
  process.env.JWT_KEY = "asdfasdf";

  console.log("1. Starting MongoMemoryServer...");

  mongo = await MongoMemoryServer.create();

  console.log("2. MongoMemoryServer started");

  const mongoUri = mongo.getUri();

  console.log("3. Connecting to MongoDB...");

  await mongoose.connect(mongoUri);

  console.log("4. MongoDB connected successfully");
}, 120000);

beforeEach(async () => {
  jest.clearAllMocks();

  if (mongoose.connection.db) {
    const collections = await mongoose.connection.db.collections();

    for (const collection of collections) {
      await collection.deleteMany({});
    }
  }
});
afterAll(async () => {
  await mongoose.disconnect();

  if (mongo) {
    await mongo.stop();
  }

  console.log("MongoDB disconnected and stopped");
}, 30000);

global.signin = () => {
  const payload = {
    id: new mongoose.Types.ObjectId().toHexString(),
    email: "test@test.com",
  };

  const token = jwt.sign(payload, process.env.JWT_KEY!);

  const session = { jwt: token };
  const sessionJSON = JSON.stringify(session);
  const base64 = Buffer.from(sessionJSON).toString("base64");

  return [`session=${base64}`];
};
