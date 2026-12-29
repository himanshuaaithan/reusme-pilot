import { connectToDb } from "@/lib/db";
import { aiMsg } from "@/middelware/ai.chat";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {

    try {
        console.log('hello')
        const {education} = await req.json()

        console.log(education)

        const prompt = `
       Generate a professional, concise, resume-ready education description based on this degree: ${education.degree}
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