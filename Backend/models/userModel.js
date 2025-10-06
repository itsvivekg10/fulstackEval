const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    userName: { type: String, required: true },
    email: { type: String, required: true, unique: true }, // fixed 'uniqe' typo
    pass: { type: String, required: true }, // fixed type and required
    role: { type: String, enum: ["user", "admin"], default: "user" }
});

const userModel = mongoose.model("user",userSchema)
module.exports = userModel