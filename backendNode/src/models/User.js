import mongoose from "mongoose";
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [ true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Invalid email'],
        index: true,
    },
    passwordHash: { type: String, required: true, select: false },
    name: { type: String, required: true, trim: true, maxlength: 80}
}, { timestamps: true })

userSchema.static.hashPassword = function (plain){
    return bcrypt.hash(plain, 12)
}

userSchema.methods.comparePassword = function (plain){
    return bcrypt.compare( plain, this.passwordHash)
}

userSchema.methods.toJson = function(){
    const obj = this.toObject()
    delete obj.passwordHash
    delete obj.__v
    return obj
}

export const User = mongoose.model('User', userSchema)