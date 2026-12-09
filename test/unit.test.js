
import { test, expect, describe } from "@jest/globals";

import {
    isValidUser,
    findUserById,
    searchUser,
    getAllUsers,
    getUserCount
} from "../Server.js";

describe("User Utility Functions", () => {

    test("should return true for valid user", () => {

        const result = isValidUser({
            name: "Haritha",
            email: "haritha@gmail.com"
        });

        expect(result).toBe(true);
    });

    test("should return false when name is missing", () => {

        const result = isValidUser({
            name: "",
            email: "haritha@gmail.com"
        });

        expect(result).toBe(false);
    });

    test("should return false when email is missing", () => {

        const result = isValidUser({
            name: "Haritha",
            email: ""
        });

        expect(result).toBe(false);
    });

    test("should return false for invalid email", () => {

        const result = isValidUser({
            name: "Haritha",
            email: "invalidemail"
        });

        expect(result).toBe(false);
    });

    test("should find user by ID", () => {

        const users = [
            { id: 1, name: "Haritha" },
            { id: 2, name: "Arun" },
            { id: 3, name: "Priya" }
        ];

        const result = findUserById(users, 2);

        expect(result).toEqual({
            id: 2,
            name: "Arun"
        });
    });

    test("should return undefined for invalid ID", () => {

        const users = [
            { id: 1, name: "Haritha" },
            { id: 2, name: "Arun" }
        ];

        const result = findUserById(users, 10);

        expect(result).toBeUndefined();
    });

    test("should find user using string ID", () => {

        const users = [
            { id: 1, name: "Haritha" },
            { id: 2, name: "Arun" }
        ];

        const result = findUserById(users, "1");

        expect(result.name).toBe("Haritha");
    });

    test("should search user by name", () => {

        const users = [
            { id: 1, name: "Haritha" },
            { id: 2, name: "Arun" },
            { id: 3, name: "Priya" }
        ];

        const result = searchUser(users, "arun");

        expect(result).toHaveLength(1);
    });

    test("should get all users", () => {

        expect(getAllUsers()).toHaveLength(3);
    });

    test("should get user count", () => {

        expect(getUserCount([1, 2, 3])).toBe(3);
    });

});
