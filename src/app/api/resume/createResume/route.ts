import { connectToDb } from "@/lib/db";
import { verifyToken } from "@/middelware/jwtToken";
import resumeModel from "@/models/reumse.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {

    try {
        connectToDb();

        const token = req.cookies.get('token')?.value

        if (!token) {
            return NextResponse.json({
                success: false,
                message: 'token not found'
            }, { status: 403 })
        }

        const userId = await verifyToken(token)

        const resume = await resumeModel.create({
            userId: userId
        })

        return NextResponse.json({
            success: true,
            message: 'resume create successfully',
            data: resume
        }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({
            success: false,
            message: 'something went worng'
        }, { status: 500 })
    }

}