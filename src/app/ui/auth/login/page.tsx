'use client'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addUser } from '@/store/userSlice'


type Props = {}

const page = (props: Props) => {

    const dispatch = useDispatch()
    const router = useRouter()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    async function submitHandler(e: any) {
        e.preventDefault()
        setError('')

        try {
            const response = await axios.post('https://resumepilot-pgi3.onrender.com/api/auth/login', { email, password })

            dispatch(addUser(response.data))
            router.replace('/ui/dashboard/homepage')
            router.refresh()
        } catch (err: any) {
            setError(err?.response?.data?.message || 'Unable to log in')
        }

    }

    const inputClass = 'w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-black placeholder:text-neutral-400 outline-none focus:border-black focus:ring-1 focus:ring-black'

    return (
        <div className='flex min-h-screen items-center justify-center bg-white px-4'>
            <div className='w-full max-w-sm rounded-2xl border border-neutral-200 bg-white p-8 shadow-lg'>
                <h1 className='text-3xl font-bold text-black'>Welcome back</h1>
                <p className='mt-1 mb-8 text-neutral-500'>Log in to your account</p>

                <form onSubmit={(e) => { submitHandler(e) }} className='flex flex-col gap-4' >
                    <label className='flex flex-col gap-1.5 text-sm font-medium text-neutral-800'>
                        Email
                        <input onChange={(e) => { setEmail(e.target.value) }} className={inputClass} type="text" placeholder='Enter your email' />
                    </label>
                    <label className='flex flex-col gap-1.5 text-sm font-medium text-neutral-800'>
                        Password
                        <input onChange={(e) => { setPassword(e.target.value) }} className={inputClass} type="password" placeholder='Enter your password' />
                    </label>
                    <button className='mt-2 w-full rounded-lg bg-black py-3 font-semibold text-white transition hover:bg-neutral-800 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 active:scale-95' onClick={() => { console.log('hello') }}>Log in</button>
                    {error && <p className='text-sm font-medium text-red-600'>{error}</p>}
                </form>
            </div>
        </div>
    )
}

export default page