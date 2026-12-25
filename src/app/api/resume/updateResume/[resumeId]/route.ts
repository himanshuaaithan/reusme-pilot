import { connectToDb } from "@/lib/db";
import resumeModel from "@/models/reumse.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest, { params }: { params: Promise<{ resumeId: string }> }) {

    try {
        connectToDb();

        const { resumeId } = await params

        const body = await req.json()
        

        const resume = await resumeModel.findByIdAndUpdate(
            resumeId,
            {
                $set: body
            },
            {
                runValidators: true
            }
        )

        return NextResponse.json({
            success: true,
            message: 'resume update successfully',
            data: resume
        }, { status: 200 })

    } catch (error) {
        console.log(error)
        return NextResponse.json({
            success: true,
            message: 'someting went worng'
        }, { status: 500 })
    }



}