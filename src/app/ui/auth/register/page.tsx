'use client'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

type Props = {}

const page = (props: Props) => {

    const router = useRouter()

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    async function submitHandler(e: any) {
        e.preventDefault()
        console.log(name, email, password)

        const response = await axios.post('http://localhost:3000/api/auth/register',
            { name, email, password }
        )

        router.push('/ui/dashboard')

        console.log(response)

    }
    return (
        <div>
            <form onSubmit={(e) => { submitHandler(e) }} className='flex flex-col w-50 gap-3' >
                <input onChange={(e) => { setName(e.target.value) }} className='border' type="text" placeholder='enter your name' />
                <input onChange={(e) => { setEmail(e.target.value) }} className='border' type="text" placeholder='enter your email' />
                <input onChange={(e) => { setPassword(e.target.value) }} className='border' type="text" placeholder='enter you password' />
                <button className='bg-amber-800 active:scale-95' onClick={() => { console.log('hello') }}>Register buddy</button>
            </form>
        </div>
    )
}

export default page