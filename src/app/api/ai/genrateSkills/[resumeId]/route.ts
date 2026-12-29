import { connectToDb } from "@/lib/db";
import { aiMsg } from "@/middelware/ai.chat";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ resumeId: string }> }) {

    try {

        connectToDb();

        const role = req.nextUrl.searchParams.get('role')


        const prompt = `
        GeneraGenerate relevant technical skills for this job role: ${role}
        Return only a valid JSON array.
        `
        const respone = await aiMsg(prompt)

        return NextResponse.json({
            success: true,
            message: 'recive respone form user',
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