import { IDecoded } from "@/types/user.types";
import Jwt from "jsonwebtoken";
import mongoose from "mongoose";


export async function genrateToken(email: string, _id: mongoose.Types.ObjectId) {
    return Jwt.sign({
        email: email,
        id: _id
    }, process.env.JWT!, {
        expiresIn: '7d'
    })
}

export async function verifyToken<T>(token: string) {

    const decoded = Jwt.verify(token, process.env.JWT!);
    return decoded.id
}