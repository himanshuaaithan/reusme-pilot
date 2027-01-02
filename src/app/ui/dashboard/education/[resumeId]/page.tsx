'use client'
import axios from 'axios'
import React, { useState } from 'react'
import { useParams } from 'next/navigation'
import { useRouter } from 'next/navigation'


type Props = {}

const page = (props: Props) => {
    const router = useRouter()
    const params = useParams()
    const resumeId = params.resumeId
    const [degree, setdegree] = useState('')
    const [startDate, setStartDate] = useState('')
    const [endDate, setEndDate] = useState("")
    const [description, setDescription] = useState("")

    async function submitHandler(e: any) {
        e.preventDefault()

        console.log('resume is updateing now')
        const resume = await axios.post(`https://resumepilot-pgi3.onrender.com/api/resume/updateResume/${resumeId}`, {
            education: {
                degree: degree,
                startDate: startDate,
                endDate: endDate,
                description: description
            }
        })

        console.log(`resuem is updating`, resume)

        router.push(`/ui/dashboard/projects/${resumeId}`)


    }

    async function generateDescription() {
        console.log('ai creating respone ')
        const response = await axios.post(`https://resumepilot-pgi3.onrender.com/api/ai/educationDescription`, {
            education: {
                degree: degree
            }
        })

        console.log(`ai create response ------->`, response.data.data)
        setDescription(response.data.data)


    }

    const inputClass = 'w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-black outline-none placeholder:text-neutral-400 focus:border-black focus:ring-1 focus:ring-black'
    const labelClass = 'flex flex-col gap-1.5 text-sm font-medium text-neutral-800'

    return (
        <main className='flex min-h-screen items-center justify-center bg-white px-4 py-12 text-black'>
            <div className='w-full max-w-xl rounded-2xl border border-neutral-200 p-6 shadow-lg sm:p-8'>
                <h1 className='text-3xl font-extrabold'>Education</h1>
                <p className='mt-1 mb-6 text-neutral-500'>Add your degree and dates.</p>

                <form onSubmit={(e) => { submitHandler(e) }} className='flex flex-col gap-4'>
                    <label className={labelClass}>
                        Degree
                        <input onChange={(e) => { setdegree(e.target.value) }} className={inputClass} type="text" placeholder='e.g. B.Tech Computer Science' />
                    </label>

                    <div className='grid gap-4 sm:grid-cols-2'>
                        <label className={labelClass}>
                            Start date
                            <input onChange={(e) => { setStartDate(e.target.value) }} className={inputClass} type="date" />
                        </label>
                        <label className={labelClass}>
                            End date
                            <input onChange={(e) => { setStartDate(e.target.value) }} className={inputClass} type="date" />
                        </label>
                    </div>

                    <label className={labelClass}>
                        Description
                        <textarea value={description} onChange={(e) => { setDescription(e.target.value) }} className={`${inputClass} h-32 resize-y`} placeholder='Enter description'></textarea>
                    </label>

                    <button className='w-full rounded-lg bg-black py-3 font-semibold text-white transition hover:cursor-pointer hover:bg-neutral-800 active:scale-95'>Add education</button>
                </form>

                <button onClick={() => { generateDescription() }} className='mt-3 w-full rounded-lg border border-black bg-white py-3 font-semibold text-black transition hover:cursor-pointer hover:bg-neutral-100 active:scale-95'>Generate with AI</button>
            </div>
        </main>
    )
}

export default page