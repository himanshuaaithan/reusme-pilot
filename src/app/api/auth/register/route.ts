import { IRegisterBody } from "@/types/user.types";
import { NextRequest, NextResponse } from "next/server";
import userModel from "@/models/user.model";
import { connectToDb } from "@/lib/db";
import { genrateToken } from "@/middelware/jwtToken";

export async function POST(req: NextRequest) {

    try {

        connectToDb()

        const { name, email, password, role }: IRegisterBody = await req.json()

        const isUserAlreadyExits = await userModel.findOne({ email })

        if (isUserAlreadyExits) {
            return NextResponse.json({
                success: false,
                message: "user with this emial already exits"
            }, {
                status: 409
            })
        }

        const user = await userModel.create({ name, email, password, role })

        await user.save()


        const response = NextResponse.json({
            success: true,
            message: 'user register successfully',
            data: user
        })

        const token = await genrateToken(user.email, user._id)

        response.cookies.set('token', token)

        return response

    } catch (err) {
        console.log(err)
        return NextResponse.json({
            success: false,
            message: 'somthing went worng in register api',
        }, { status: 500 })
    }
}