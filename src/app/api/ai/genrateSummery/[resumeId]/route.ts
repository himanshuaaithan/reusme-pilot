import { connectToDb } from "@/lib/db";
import { aiMsg } from "@/middelware/ai.chat";
import resumeModel from "@/models/reumse.model";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ resumeId: string, role: string }> }) {

    try {
        connectToDb()

        const { resumeId } = await params


        const role = req.nextUrl.searchParams.get('role')

        const promt = `
        this is the role ${role} of user make a strong summery for the user based on 2026-27 year's 
        summery under 30 word use strong vacublary that it 
        `
        const respone = await aiMsg(promt)

        return NextResponse.json({
            success: true,
            message: 'summery is genrate successfully',
            data: respone
        }, { status: 200 })


    } catch (error) {
        console.log(error)
        return NextResponse.json({
            success: false,
            message: 'something went worng'
        }, { status: 500 })

    }

}