const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true
    },
    username: {
        type: String,
        trim: true,
        sparse: true,
        unique: true
    },
    role: {
        type: String,
        enum: ["Admin", "Doctor", "Nurse"],
        default: "Doctor"
    },
    first: {
        type: String,
        trim: true
    },
    last: {
        type: String,
        trim: true
    },
    phone: {
        type: String,
        trim: true
    },
    linked: {
        type: String,
        trim: true
    },
    bio: {
        type: String,
        trim: true
    },
    active: {
        type: Boolean,
        default: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    password: {
        type: String,
        select: false
    },
}, {
    toJSON: {
        transform: (document, value) => {
            delete value.password;
            return value;
        }
    }
});

module.exports = mongoose.model("User", userSchema);