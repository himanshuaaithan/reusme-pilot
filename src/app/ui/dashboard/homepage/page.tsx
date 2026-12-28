'use client'
import axios from 'axios'
import React, { useEffect } from 'react'
import { UseSelector, UseDispatch, useSelector, useDispatch } from 'react-redux'
import { addUser } from '@/store/userSlice'
import { useParams } from 'next/navigation'



type Props = {}

const page = (props: Props) => {
    const user = useSelector((state: any) => state.user.user)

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

    console.log(user)


    if (user === null) {
        return <main>loading</main>
    }


    async function createResume() {

        console.log(`create resume api call from dashboard`)
        const response = await axios.post('http://localhost:3000/api/resume/createResume', {
            params: { role: user.data.role }
        })

        console.log(response.data)

    }

    return (
        <div>
            <button className='bg-amber-600' onClick={() => { createResume() }}>create resume</button>
        </div>
    )
}

export default page