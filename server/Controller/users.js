
import Users from "../model/userSchema.js";

export const adduser = async (req, res) => {
    try {
        const user = new Users(req.body);
        await user.save();

        res.status(201).json({
            message: "User added successfully",
            user
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const users = async (req, res) => {
    try {
        const data = await Users.find();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const singleuser = async (req, res) => {
    try {
        const data = await Users.findById(req.params.id);

        if (!data) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateuser = async (req, res) => {
    try {
        const data = await Users.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!data) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({
            message: "User updated successfully",
            data
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteuser = async (req, res) => {
    try {
        const data = await Users.findByIdAndDelete(req.params.id);

        if (!data) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
