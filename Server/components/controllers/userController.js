const router = require('express').Router();
const mongoose = require('mongoose');
const User = require('../model/userModel');
const { hashPassword, verifyPassword } = require('../utils/passwordUtils');

const userFields = [
    'email', 'username', 'role', 'first', 'last',
    'phone', 'linked', 'bio', 'active', 'password'
];

// List all accounts.
router.get('/', async (request, response) => {
    try {
        const users = await User.find().sort({ last: 1, first: 1, email: 1 });
        response.status(200).json(users);
    } catch (error) {
        response.status(500).json({
            message: "Unable to retrieve users",
            error: error.message,
            success: false
        });
    }
});

// Create a new account.
router.post('/', async (request, response) => {
    try {
        const body = request.body || {};
        const fields = {};
        for (const field of userFields) {
            if (Object.prototype.hasOwnProperty.call(body, field)) {
                fields[field] = body[field];
            }
        }
        if (Object.prototype.hasOwnProperty.call(body, 'name')) {
            fields.name = body.name;
        } else if (fields.first !== undefined || fields.last !== undefined) {
            fields.name = `${fields.first || ''} ${fields.last || ''}`.trim();
        }

        if (!fields.email || !fields.name) {
            return response.status(400).json({
                message: "Email and name are required",
                success: false
            });
        }
        if (typeof fields.password !== 'string' || fields.password.length < 8 || fields.password.length > 128) {
            return response.status(400).json({
                message: "Password must be between 8 and 128 characters",
                success: false
            });
        }
        fields.password = await hashPassword(fields.password);

        const newUser = new User(fields);
        await newUser.save();
        response.status(201).json({
            message: "User created successfully",
            success: true,
            user: newUser
        });
    } catch (error) {
        if (error.code === 11000) {
            return response.status(409).json({
                message: "Email or username already exists",
                success: false
            });
        }
        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return response.status(400).json({
                message: error.message,
                success: false
            });
        }
        response.status(500).json({
            message: "Unable to create user",
            error: error.message,
            success: false
        });
    }
});

// Update an account.
router.put('/:id', async (request, response) => {
    if (!mongoose.isValidObjectId(request.params.id)) {
        return response.status(400).json({ message: "Invalid user ID", success: false });
    }

    try {
        const user = await User.findById(request.params.id).select('+password');
        if (!user) {
            return response.status(404).json({
                message: "User not found",
                success: false
            });
        }

        const body = request.body || {};
        const fields = {};
        for (const field of userFields) {
            if (Object.prototype.hasOwnProperty.call(body, field)) {
                fields[field] = body[field];
            }
        }
        if (Object.prototype.hasOwnProperty.call(body, 'name')) {
            fields.name = body.name;
        } else if (fields.first !== undefined || fields.last !== undefined) {
            fields.name = `${fields.first || ''} ${fields.last || ''}`.trim();
        }

        if (fields.password !== undefined) {
            const currentPassword = body.currentPassword;
            if (typeof currentPassword !== 'string' || !currentPassword) {
                return response.status(400).json({
                    message: "Current password is required to change the password",
                    success: false
                });
            }
            if (typeof fields.password !== 'string' || fields.password.length < 8 || fields.password.length > 128) {
                return response.status(400).json({
                    message: "Password must be between 8 and 128 characters",
                    success: false
                });
            }
            if (!user.password || !await verifyPassword(currentPassword, user.password)) {
                return response.status(401).json({
                    message: "Current password is incorrect",
                    success: false
                });
            }
            fields.password = await hashPassword(fields.password);
        }

        user.set(fields);
        if (fields.first !== undefined || fields.last !== undefined) {
            user.name = `${user.first || ''} ${user.last || ''}`.trim();
        }
        await user.save();
        response.status(200).json({
            message: "User updated successfully",
            success: true,
            user
        });
    } catch (error) {
        if (error.code === 11000) {
            return response.status(409).json({
                message: "Email or username already exists",
                success: false
            });
        }
        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return response.status(400).json({
                message: error.message,
                success: false
            });
        }
        response.status(500).json({
            message: "Unable to update user",
            error: error.message,
            success: false
        });
    }
});

// Update an account's active status.
router.patch('/:id/status', async (request, response) => {
    if (!mongoose.isValidObjectId(request.params.id)) {
        return response.status(400).json({ message: "Invalid user ID", success: false });
    }
    if (typeof request.body?.active !== 'boolean') {
        return response.status(400).json({
            message: "Active must be a boolean",
            success: false
        });
    }

    try {
        const user = await User.findById(request.params.id);
        if (!user) {
            return response.status(404).json({
                message: "User not found",
                success: false
            });
        }
        user.active = request.body.active;
        await user.save();
        response.status(200).json({
            message: "User status updated successfully",
            success: true,
            user
        });
    } catch (error) {
        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return response.status(400).json({
                message: error.message,
                success: false
            });
        }
        response.status(500).json({
            message: "Unable to update user status",
            error: error.message,
            success: false
        });
    }
});

// Delete an account.
router.delete('/:id', async (request, response) => {
    if (!mongoose.isValidObjectId(request.params.id)) {
        return response.status(400).json({ message: "Invalid user ID", success: false });
    }

    try {
        const user = await User.findByIdAndDelete(request.params.id);
        if (!user) {
            return response.status(404).json({
                message: "User not found",
                success: false
            });
        }
        response.status(200).json({
            message: "User deleted successfully",
            success: true
        });
    } catch (error) {
        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return response.status(400).json({
                message: error.message,
                success: false
            });
        }
        response.status(500).json({
            message: "Unable to delete user",
            error: error.message,
            success: false
        });
    }
});

module.exports = router;
