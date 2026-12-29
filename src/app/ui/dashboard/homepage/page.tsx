'use client'
import axios from 'axios'
import React, { useEffect } from 'react'
import { UseSelector, UseDispatch, useSelector, useDispatch } from 'react-redux'
import { addUser } from '@/store/userSlice'
import { useParams } from 'next/navigation'
import { useRouter } from 'next/navigation'



type Props = {}

const page = (props: Props) => {
    const user = useSelector((state: any) => state.user.user)

    const router = useRouter()

    const params = useParams

    const dispatch = useDispatch()

    useEffect(() => {
        async function userFatch() {
            console.log(`useEffect funvtion call`)
            const response = await axios.get('http://localhost:3000/api/auth/me');
            dispatch(addUser(response.data))
        }
        userFatch()
    }, [])



    if (user === null) {
        return <main>loading</main>
    }


    async function createResume() {

        console.log(`create resume api call from dashboard`)
        const response = await axios.post('http://localhost:3000/api/resume/createResume', {
            params: { role: user.data.role }
        })

        console.log( `this is resuem response ------>`,response.data.data._id)

        router.push(`/ui/dashboard/profile/${response.data.data._id}`)
    }

    return (
        <div className='flex justify-center items-center h-screen flex-col'>
            <h1 className='text-4xl font-extrabold'>resume pilot is here </h1>
            <button className='bg-amber-600 p-1 rounded-2xl  hover:cursor-pointer mt-5'   onClick={() => { createResume() }}>Create Resume</button>
        </div>
    )
}

export default page