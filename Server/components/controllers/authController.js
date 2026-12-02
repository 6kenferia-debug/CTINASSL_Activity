const router = require('express').Router();
const User = require('../model/userModel');
const {
    hashPassword,
    isHashedPassword,
    verifyPassword
} = require('../utils/passwordUtils');

function publicUser(user) {
    return {
        id: user._id.toString(),
        email: user.email,
        first: user.first || '',
        last: user.last || '',
        name: user.name,
        role: user.role,
        active: user.active !== false
    };
}

function validEmail(value) {
    return typeof value === 'string'
        && value.length <= 254
        && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

async function signUp(request, response) {
    const body = request.body || {};
    const first = typeof body.firstName === 'string' ? body.firstName.trim() : '';
    const last = typeof body.lastName === 'string' ? body.lastName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = body.password;

    if (!first || first.length > 80 || !last || last.length > 80 || !validEmail(email)) {
        return response.status(400).json({
            message: "Enter a valid email address, first name, and last name",
            success: false
        });
    }
    if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
        return response.status(400).json({
            message: "Password must be between 8 and 128 characters",
            success: false
        });
    }

    try {
        const user = new User({
            email,
            first,
            last,
            name: `${first} ${last}`,
            role: 'Doctor',
            active: true,
            password: await hashPassword(password)
        });
        await user.save();

        return response.status(201).json({
            message: "Account created successfully",
            success: true,
            user: publicUser(user)
        });
    } catch (error) {
        if (error.code === 11000) {
            return response.status(409).json({
                message: "An account with this email already exists",
                success: false
            });
        }
        if (error.name === 'ValidationError') {
            return response.status(400).json({
                message: error.message,
                success: false
            });
        }
        return response.status(500).json({
            message: "Unable to create account",
            error: error.message,
            success: false
        });
    }
}

async function logIn(request, response) {
    const body = request.body || {};
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const username = typeof body.username === 'string' ? body.username.trim() : '';
    const password = body.password;

    if ((!email && !username) || typeof password !== 'string' || password.length > 1024) {
        return response.status(400).json({
            message: "Email and password are required",
            success: false
        });
    }

    try {
        const identity = email || username;
        const user = await User.findOne({
            $or: [{ email: identity }, { username: identity }]
        }).select('+password');

        if (!user || !await verifyPassword(password, user.password)) {
            return response.status(401).json({
                message: "Invalid email or password",
                success: false
            });
        }
        if (user.active === false) {
            return response.status(403).json({
                message: "This account is inactive",
                success: false
            });
        }

        if (!isHashedPassword(user.password)) {
            user.password = await hashPassword(password);
            await user.save();
        }

        return response.status(200).json({
            message: "Login successful",
            success: true,
            user: publicUser(user)
        });
    } catch (error) {
        return response.status(500).json({
            message: "Unable to log in",
            error: error.message,
            success: false
        });
    }
}

router.post('/signup', signUp);
router.post('/login', logIn);

module.exports = router;
