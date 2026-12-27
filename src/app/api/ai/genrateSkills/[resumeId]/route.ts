import { connectToDb } from "@/lib/db";
import { aiMsg } from "@/middelware/ai.chat";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ resumeId: string }> }) {

    try {

        connectToDb();

        const { resumeId } = await params
        const role = req.nextUrl.searchParams.get('role')


        const prompt = `
        this is the user role define skill based on the role , the role is ${role}
        `
        const respone = await aiMsg(prompt)

        return NextResponse.json({
            success: true,
            message: 'recive respone form user',
            data: respone
        }, { status: 200 })

    } catch (error) {

    }



}