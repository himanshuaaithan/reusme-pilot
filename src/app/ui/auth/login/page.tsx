'use client'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { UseSelector, useDispatch, useSelector } from 'react-redux'
import { addUser } from '@/store/userSlice'


type Props = {}

const page = (props: Props) => {

    const userData = useSelector((state: any) => { state.user.userValue })
    const dispatch = useDispatch()

    console.log(userData)

    const router = useRouter()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    async function submitHandler(e: any) {
        e.preventDefault()
        console.log(email, password)

        const response = await axios.post('http://localhost:3000/api/auth/login',
            { email, password }
        )

        dispatch(addUser(response.data))

        router.push('/ui/dashboard/homepage')

        console.log(response)

    }
    return (
        <div>
            <form onSubmit={(e) => { submitHandler(e) }} className='flex flex-col w-50 gap-3' >
                <input onChange={(e) => { setEmail(e.target.value) }} className='border' type="text" placeholder='enter your email' />
                <input onChange={(e) => { setPassword(e.target.value) }} className='border' type="text" placeholder='enter you password' />
                <button className='bg-amber-800 active:scale-95' onClick={() => { console.log('hello') }}>Log in</button>
            </form>
        </div>
    )
}

export default page