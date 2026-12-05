import request from "supertest";
import { app } from "../../app";

it("responds with details about the current user", async () => {
  // Test case for the current user route
  const cookie = await global.signin();

  const response = await request(app)
    .get("/api/users/currentuser")
    .set("Cookie", cookie)
    .send()
    .expect(200); // Expect a 200 OK response

  expect(response.body.currentUser.email).toEqual("test@test.com"); // Check if the email of the current user matches the expected value
});

it("responds with null if not authenticated", async () => {
  // Test case for unauthenticated access to the current user route
  const response = await request(app)
    .get("/api/users/currentuser")
    .send()
    .expect(200); // Expect a 200 OK response even if the user is not authenticated

  expect(response.body.currentUser).toEqual(null); // Check if the currentUser is null for unauthenticated requests
});
