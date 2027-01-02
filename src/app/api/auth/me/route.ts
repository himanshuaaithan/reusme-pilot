import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/middelware/jwtToken";
import userModel from "@/models/user.model";
import { connectToDb } from "@/lib/db";


export async function GET(req: NextRequest) {

    try {
        connectToDb()

        const token = req.cookies.get('token')?.value
        if (!token) {
            return NextResponse.json({
                success: false,
                message: 'unauthorized'
            }, {
                status: 403
            })
        }

        const userId = await verifyToken(token!)


        const user = await userModel.findById({ _id: userId })

        if (!user) {
            return NextResponse.json({
                success: false,
                message: 'user not found'
            }, {
                status: 404
            })
        }


        return NextResponse.json({
            success: true,
            message: 'user found successfully',
            data: {
                _id: user._id,
                email: user.email,
                name: user.name,
                role: user.role
            }
        }, {
            status: 200
        })
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: 'something went wrong'
        }, {
            status: 500
        })

    }

}   