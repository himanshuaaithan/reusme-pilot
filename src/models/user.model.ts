import { IUser } from "@/types/user.types";
import mongoose from "mongoose";
import bcrypt from 'bcrypt'

const userSchema = new mongoose.Schema<IUser>({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        required: true
    },
    phoneNo: {
        type: String,
    },
}, { timestamps: true })

userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 10)
})

userSchema.methods.vaildPassword = async function (password: string) {
    return await bcrypt.compare(password, this.password)
}

const userModel = mongoose.models.user || mongoose.model('user', userSchema)

export default userModel