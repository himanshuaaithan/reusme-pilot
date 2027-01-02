'use client'
import axios from 'axios'
import React, { Suspense, useState } from 'react'
import { useParams } from 'next/navigation'
import { useRouter } from 'next/navigation'

type Props = {}

const page = (props: Props) => {
    const router = useRouter()
    const params = useParams()
    const resumeId = params.resumeId
    const [title, setTitle] = useState('')
    const [singaltach, setSingletach] = useState('')
    const [tachStack, setTachStack] = useState<string[]>([])
    const [description, setDescription] = useState("")

    async function submitHandler(e: any) {
        e.preventDefault()
        console.log('resume is updateing now')
        const resume = await axios.post(`https://resumepilot-pgi3.onrender.com/api/resume/updateResume/${resumeId}`, {
            projects: {
                title: title,
                tachStack: tachStack,
                description: description
            }
        })
        console.log(`resuem is updating`, resume)
        router.push(`/ui/dashboard/resumepage/${resumeId}`)
    }

    async function generateDescription() {
        console.log('ai creating respone ')
        const response = await axios.post(`https://resumepilot-pgi3.onrender.com/api/ai/projectDescription`, {
            projects: {
                title: title,
                tachStack: tachStack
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
                <h1 className='text-3xl font-extrabold'>Projects</h1>
                <p className='mt-1 mb-6 text-neutral-500'>Add your project, its tech stack and a description.</p>

                <form onSubmit={(e) => { submitHandler(e) }} className='flex flex-col gap-4'>
                    <label className={labelClass}>
                        Title
                        <input onChange={(e) => { setTitle(e.target.value) }} className={inputClass} type="text" placeholder='e.g. Resume Builder' />
                    </label>

                    <div>
                        <div className='flex items-end gap-2'>
                            <label className={`${labelClass} min-w-0 flex-1`}>
                                Tech stack
                                <input onChange={(e) => { setSingletach(e.target.value) }} className={inputClass} type="text" placeholder='Add one at a time' />
                            </label>
                            <button type='button' onClick={() => { setTachStack(prev => [...prev, singaltach]) }} className='rounded-lg border border-black px-5 py-3 font-semibold hover:cursor-pointer hover:bg-neutral-100 active:scale-95'>Add</button>
                        </div>

                        <div className='mt-3 flex flex-wrap gap-2'>
                            {tachStack?.map((item, idx) => {
                                return <span key={idx} className='rounded-full border border-black px-4 py-1 text-sm font-medium'>{item}</span>
                            })}
                        </div>
                    </div>

                    <label className={labelClass}>
                        Description
                        <textarea value={description} onChange={(e) => { setDescription(e.target.value) }} className={`${inputClass} h-32 resize-y`} placeholder='Enter description'></textarea>
                    </label>

                    <button className='w-full rounded-lg bg-black py-3 font-semibold text-white transition hover:cursor-pointer hover:bg-neutral-800 active:scale-95'>Add project</button>
                </form>

                <button onClick={() => { generateDescription() }} className='mt-3 w-full rounded-lg border border-black bg-white py-3 font-semibold text-black transition hover:cursor-pointer hover:bg-neutral-100 active:scale-95'>Generate with AI</button>
            </div>
        </main>
    )
}

export default page