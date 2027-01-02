'use client'
import axios from 'axios'
import React, { useEffect } from 'react'
import { UseSelector, UseDispatch, useSelector, useDispatch } from 'react-redux'
import { addUser } from '@/store/userSlice'
import { useParams } from 'next/navigation'
import { useRouter } from 'next/navigation'



type Props = {}

const steps = [
    { code: '01', title: 'Profile', text: 'Add your profile, skills and education.' },
    { code: '02', title: 'Projects', text: 'Add the projects you are proud of.' },
    { code: '03', title: 'Review', text: 'Review your resume and start applying.' },
]

const page = (props: Props) => {
    const user = useSelector((state: any) => state.user.user)

    const router = useRouter()

    const params = useParams

    const dispatch = useDispatch()

    useEffect(() => {
        async function userFatch() {
            try {
                const response = await axios.get('/api/auth/me')
                dispatch(addUser(response.data))
            } catch {
                router.replace('/ui/auth/login')
                router.refresh()
            }
        }
        userFatch()
    }, [dispatch, router])



    if (user === null) {
        return (
            <main className='flex h-screen flex-col items-center justify-center gap-4 bg-white text-black'>
                <div className='h-10 w-10 animate-spin rounded-full border-4 border-neutral-200 border-t-black' />
                <p className='font-mono text-sm uppercase tracking-widest'>Loading...</p>
            </main>
        )
    }


    async function createResume() {

        console.log(`create resume api call from dashboard`)
        const response = await axios.post('https://resumepilot-pgi3.onrender.com/api/resume/createResume', {
            params: { role: user.data.role }
        })

        console.log( `this is resuem response ------>`,response.data.data._id)

        router.push(`/ui/dashboard/profile/${response.data.data._id}`)
    }

    return (
        <main className='flex min-h-screen flex-col items-center justify-center bg-white px-4 py-12 text-black'>
            <p className='font-mono text-xs uppercase tracking-[0.4em] text-neutral-500'>ResumePilot</p>
            <h1 className='mt-3 text-center text-4xl font-extrabold sm:text-6xl'>Build your resume, the simple way.</h1>
            <p className='mt-4 max-w-md text-center text-neutral-600'>You bring the experience, we help you put it on one clean page.</p>

            <button className='mt-8 rounded-full bg-black px-8 py-3 font-bold text-white transition hover:cursor-pointer hover:bg-neutral-800 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 active:scale-95' onClick={() => { createResume() }}>Create Resume →</button>

            <ol className='mt-12 grid w-full max-w-2xl gap-4 sm:grid-cols-3'>
                {steps.map((step) => (
                    <li key={step.code} className='rounded-2xl border border-neutral-200 p-5 transition hover:-translate-y-1 hover:border-black'>
                        <p className='font-mono text-sm text-neutral-400'>{step.code}</p>
                        <h2 className='mt-2 font-bold'>{step.title}</h2>
                        <p className='mt-1 text-sm text-neutral-600'>{step.text}</p>
                    </li>
                ))}
            </ol>
        </main>
    )
}

export default page