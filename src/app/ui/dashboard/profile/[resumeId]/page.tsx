'use client'
import axios from 'axios'
import { useParams } from 'next/navigation'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'



type Props = {}

const page = (props: Props) => {
    const params = useParams()
    const resumeId = params.resumeId
    const router = useRouter()
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [githubURl, setgithubURl] = useState('')

    async function submitHandler(e: any) {
        e.preventDefault()

        const resume = await axios.post(`https://resumepilot-pgi3.onrender.com/api/resume/updateResume/${resumeId}`, {
            profile: {
                name: name,
                email: email,
                gitHub: githubURl
            }
        })

        setName('')
        setEmail('')
        setgithubURl('')

        router.push(`/ui/dashboard/summery/${resumeId}`)
    }

    const inputClass = 'w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-black placeholder:text-neutral-400 outline-none focus:border-black focus:ring-1 focus:ring-black'
    const labelClass = 'flex flex-col gap-1.5 text-sm font-medium text-neutral-800'

    return (
        <main className='flex min-h-screen items-center justify-center bg-white px-4 py-12 text-black'>
            <div className='w-full max-w-md overflow-hidden rounded-3xl border-2 border-black bg-white shadow-[8px_8px_0_0_#000]'>
                <div className='flex items-center justify-between bg-black px-6 py-3 font-mono text-xs uppercase tracking-widest text-white'>
                    <span>ResumePilot</span>
                    <span>Profile</span>
                </div>

                <div className='p-6 sm:p-8'>
                    <h1 className='text-3xl font-extrabold'>Your profile</h1>
                    <p className='mt-1 mb-8 text-neutral-500'>These details go at the top of your resume.</p>

                    <form onSubmit={(e) => { submitHandler(e) }} action="" className='flex flex-col gap-4'>
                        <label className={labelClass}>
                            Name
                            <input onChange={(e) => { setName(e.target.value) }} className={inputClass} type="text" placeholder='Your full name' />
                        </label>
                        <label className={labelClass}>
                            Email
                            <input onChange={(e) => { setEmail(e.target.value) }} className={inputClass} type="text" placeholder='you@example.com' />
                        </label>
                        <label className={labelClass}>
                            GitHub URL
                            <input onChange={(e) => { setgithubURl(e.target.value) }} className={inputClass} type="text" placeholder='github.com/username' />
                        </label>
                        <button className='mt-2 w-full rounded-full bg-black py-3 font-bold text-white transition hover:cursor-pointer hover:bg-neutral-800 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 active:scale-95'>Create profile →</button>
                    </form>
                </div>
            </div>
        </main>
    )
}



export default page