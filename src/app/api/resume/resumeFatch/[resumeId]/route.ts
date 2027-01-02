import { connectToDb } from "@/lib/db";
import { verifyToken } from "@/middelware/jwtToken";
import resumeModel from "@/models/reumse.model";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ resumeId: string }> }) {

    try {

        await connectToDb()
        const { resumeId } = await params

        const token = req.cookies.get('token')?.value
        console.log(`token hai ji `,token)
        const user = await verifyToken(token!)

        const resume = await resumeModel.findOne({
            userId: user,
            _id: resumeId
        })

        if (!resume) {
            return NextResponse.json({
                success: false,
                message: 'resume not found',
            }, { status: 404 })
        }

        return NextResponse.json({
            success: true,
            message: 'resume fatched successfully',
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