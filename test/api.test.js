
import request from "supertest";
import { test, expect, describe } from "@jest/globals";
import app from "../Server.js";

const api = request(app);

describe("User API Testing", () => {

    test("GET - Get all users", async () => {

        const result = await api.get("/users");

        expect(result.statusCode).toBe(200);
        expect(result.body).toHaveLength(3);

    });

    test("GET - Get user by ID", async () => {

        const result = await api.get("/users/1");

        expect(result.statusCode).toBe(200);
        expect(result.body.name).toBe("Haritha");

    });

    test("GET - User not found", async () => {

        const result = await api.get("/users/99");

        expect(result.statusCode).toBe(404);
        expect(result.body.message).toBe("User not found");

    });

    test("POST - Validate valid user", async () => {

        const result = await api
            .post("/users/validate")
            .send({
                name: "Haritha",
                email: "haritha@gmail.com"
            });

        expect(result.statusCode).toBe(200);
        expect(result.body.valid).toBe(true);

    });

    test("POST - Validate invalid user", async () => {

        const result = await api
            .post("/users/validate")
            .send({
                name: "Haritha",
                email: "invalidemail"
            });

        expect(result.statusCode).toBe(200);
        expect(result.body.valid).toBe(false);

    });

});
