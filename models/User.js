const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        Username: {
            type: String,
            required: true,
            unique : true
        },

        email: {
            type: String,
            required: true,
            unique: true
        },

        password: {
            type: String,
            required: true
        },

        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user"
        },

        phone: {
            type: String
        },

        avatar: {
            type: String
        },

        address: []
    },
    {
        timestamps: true
    }
);

const UserModel = mongoose.model("User", UserSchema);

module.exports = {
    Users: UserModel
};