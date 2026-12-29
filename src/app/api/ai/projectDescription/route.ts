import { connectToDb } from "@/lib/db";
import { aiMsg } from "@/middelware/ai.chat";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {

    try {
      
        const { projects } = await req.json()

        const prompt = `
      Generate a professional, resume-ready description for this project.

Project Details (JSON String):  ${JSON.stringify(projects)}
 descriptn just 2to3 line only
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