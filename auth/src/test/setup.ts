import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import request from "supertest";
import { app } from "../app";

jest.setTimeout(30000);
declare global {
  var signin: () => Promise<string[]>;
}
let mongo: MongoMemoryServer;

beforeAll(async () => {
  process.env.JWT_KEY = "test_jwt_key";

  mongo = await MongoMemoryServer.create();

  const mongoUri = mongo.getUri();

  const os = require("os");

  await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 5000,
    family: 4,
    runtimeAdapters: {
      os,
    },
  } as any);
}, 30000);

beforeEach(async () => {
  if (mongoose.connection.db) {
    const collections = await mongoose.connection.db.collections();

    for (let collection of collections) {
      await collection.deleteMany({});
    }
  }
});

afterAll(async () => {
  await mongoose.connection.close();

  if (mongo) {
    await mongo.stop();
  }
});

global.signin = async () => {
  const email = "test@test.com";
  const password = "password";

  const response = await request(app)
    .post("/api/users/signup")
    .send({
      email,
      password,
    })
    .expect(201);

  const cookie = response.get("Set-Cookie");

  if (!cookie) {
    throw new Error("Failed to get cookie from response");
  }
  return cookie;
};
