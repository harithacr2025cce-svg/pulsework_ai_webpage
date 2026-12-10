
import { describe, test, expect } from "@jest/globals";
import request from "supertest";

import app, {
    isValidUser,
    findUserById,
    searchUser,
    getAllUsers,
    getUserCount
} from "../Server.js";

// Helper function tests
describe("User Functions", () => {

    test("Validate a correct user", () => {
        expect(
            isValidUser({
                name: "Haritha",
                email: "haritha@gmail.com"
            })
        ).toBe(true);
    });

    test("Reject an invalid user", () => {
        expect(
            isValidUser({
                name: "Haritha",
                email: "harithagmail.com"
            })
        ).toBe(false);
    });

    test("Find user by ID", () => {
        const user = findUserById(getAllUsers(), 1);
        expect(user.name).toBe("Haritha");
    });

    test("Search user by name", () => {
        const result = searchUser(getAllUsers(), "har");
        expect(result.length).toBe(1);
    });

    test("Get all users", () => {
        expect(getAllUsers().length).toBe(3);
    });

    test("Get user count", () => {
        expect(getUserCount(getAllUsers())).toBe(3);
    });

});

// API route tests
describe("User API Tests", () => {

    test("GET /users should return status 200", async () => {
        const response = await request(app).get("/users");

        expect(response.status).toBe(200);
        expect(response.body.length).toBe(3);
    });

    test("GET /users/1 should return Haritha", async () => {
        const response = await request(app).get("/users/1");

        expect(response.status).toBe(200);
        expect(response.body.name).toBe("Haritha");
    });

    test("GET /users/100 should return 404", async () => {
        const response = await request(app).get("/users/100");

        expect(response.status).toBe(404);
        expect(response.body.message).toBe("User not found");
    });

    test("POST /users/validate should accept valid user", async () => {
        const response = await request(app)
            .post("/users/validate")
            .send({
                name: "Haritha",
                email: "haritha@gmail.com"
            });

        expect(response.status).toBe(200);
        expect(response.body.valid).toBe(true);
    });

    test("POST /users/validate should reject invalid user", async () => {
        const response = await request(app)
            .post("/users/validate")
            .send({
                name: "Haritha",
                email: "invalid-email"
            });

        expect(response.status).toBe(200);
        expect(response.body.valid).toBe(false);
    });

});
