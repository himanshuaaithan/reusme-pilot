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
            const response = await axios.get('http://localhost:3000/api/auth/me');
            dispatch(addUser(response.data))
        }
        userFatch()
    }, [])

    async function submitHandler(e: any) {
        e.preventDefault()
        const resume = await axios.post(`http://localhost:3000/api/resume/updateResume/${resumeId}`, {
            summery: summery
        })
        console.log(resume)
        router.push(`/ui/dashboard/skills/${resumeId}`)


    }

    async function genrateSummeryWithAi() {
        const response = await axios.get(`http://localhost:3000/api/ai/genrateSummery/${resumeId}`, {
            params: { role: user.data.role }
        })
        setSummery(response.data.data)
    }

    return (
        <div className='flex flex-col justify-center items-center h-screen'>
            <div>
                <form className='' onSubmit={(e) => { submitHandler(e) }}>
                    <textarea value={summery} onChange={(e) => { setSummery(e.target.value) }} className="h-50 w-100 border"
                        placeholder="summery...."></textarea>

                    <div className='gap-5  '>
                        <button className='bg-amber-600 p-1 rounded-2xl  hover:cursor-pointer'>add summery</button>
                    </div>
                </form>

                <div><button onClick={() => { console.log('genrate ai '), genrateSummeryWithAi() }} className='bg-blue-600 hover:cursor-pointer mt-4 p-1 rounded-2xl active:scale-95'>Generate summery</button></div>
            </div>
        </div>
    )
}

export default page