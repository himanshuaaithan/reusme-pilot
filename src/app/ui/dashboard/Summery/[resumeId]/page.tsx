'use client'
import React from 'react'
import axios from 'axios'
import { useParams } from 'next/navigation'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { UseDispatch } from 'react-redux'
import { addUser } from '@/store/userSlice'
import { useRouter } from 'next/navigation'


type Props = {}

const page = (props: Props) => {
    const router = useRouter()
    const dispatch = useDispatch()
    const params = useParams()
    const resumeId = params.resumeId
    const [summery, setSummery] = useState('')
    const user = useSelector((state: any) => state.user.user)


    useEffect(() => {
        async function userFatch() {
            console.log(`useEffect funvtion call`)
            const response = await axios.get('https://resumepilot-pgi3.onrender.com/api/auth/me');
            dispatch(addUser(response.data))
        }
        userFatch()
    }, [])

    async function submitHandler(e: any) {
        e.preventDefault()
        const resume = await axios.post(`https://resumepilot-pgi3.onrender.com/api/resume/updateResume/${resumeId}`, {
            summery: summery
        })
        console.log(resume)
        router.push(`/ui/dashboard/skills/${resumeId}`)


    }

    async function genrateSummeryWithAi() {
        const response = await axios.get(`https://resumepilot-pgi3.onrender.com/api/ai/genrateSummery/${resumeId}`, {
            params: { role: user.data.role }
        })
        setSummery(response.data.data)
    }

    return (
        <main className='flex min-h-screen items-center justify-center bg-white px-4 py-12 text-black'>
            <div className='w-full max-w-xl rounded-2xl border border-neutral-200 p-6 shadow-lg sm:p-8'>
                <h1 className='text-3xl font-extrabold'>Summary</h1>
                <p className='mt-1 mb-6 text-neutral-500'>Write a short intro about yourself, or generate one with AI.</p>

                <form onSubmit={(e) => { submitHandler(e) }}>
                    <textarea value={summery} onChange={(e) => { setSummery(e.target.value) }} className='h-48 w-full resize-y rounded-lg border border-neutral-300 p-4 outline-none placeholder:text-neutral-400 focus:border-black focus:ring-1 focus:ring-black'
                        aria-label='Summary' placeholder='Write your summary here...'></textarea>

                    <button className='mt-4 w-full rounded-lg bg-black py-3 font-semibold text-white transition hover:cursor-pointer hover:bg-neutral-800 active:scale-95'>Add summary</button>
                </form>

                <button onClick={() => { console.log('genrate ai '), genrateSummeryWithAi() }} className='mt-3 w-full rounded-lg border border-black bg-white py-3 font-semibold text-black transition hover:cursor-pointer hover:bg-neutral-100 active:scale-95'>Generate with AI</button>
            </div>
        </main>
    )
}

export default page