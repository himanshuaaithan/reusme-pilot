import { ILoginBody } from "@/types/user.types";
import { NextRequest, NextResponse } from "next/server";
import userModel from "@/models/user.model";
import { connectToDb } from "@/lib/db";
import { genrateToken } from "@/middelware/jwtToken";

export async function POST(req: NextRequest) {

    try {

        connectToDb()

        const { email, password }: ILoginBody = await req.json()

        const user = await userModel.findOne({ email })
        console.log(`this is userrr ----> ${user}`)

        if (!user) {
            return NextResponse.json({
                success: false,
                message: "user not found"
            }, {
                status: 409
            })
        }

        const vaildPass = await user.vaildPassword(password)

        if (!vaildPass) {
            return NextResponse.json({
                success: false,
                message: "invaild credentials"
            }, {
                status: 401
            })
        }

        const response = NextResponse.json({
            success: true,
            message: 'user register successfully',
            data: {
                _id:user._id,
                email:user.email,
                name:user.name,
                role:user.role
            }
        })

        const token = await genrateToken(user.email, user._id)

        response.cookies.set('token', token, {
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production',
            path: '/',
            maxAge: 60 * 60 * 24 * 7,
        })

        return response

    } catch (err) {
        console.log(err)
        return NextResponse.json({
            success: false,
            message: 'somthing went worng in register api',
            err

        }, { status: 500 })
    }
}