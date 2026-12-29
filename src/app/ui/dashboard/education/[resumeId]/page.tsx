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
        const resume = await axios.post(`http://localhost:3000/api/resume/updateResume/${resumeId}`, {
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
        const response = await axios.post(`http://localhost:3000/api/ai/educationDescription`, {
            education: {
                degree: degree
            }
        })

        console.log(`ai create response ------->`, response.data.data)
        setDescription(response.data.data)


    }

    return (
        <div>
            <form onSubmit={(e) => { submitHandler(e) }} className='flex flex-col w-50'>
                <input onChange={(e) => { setdegree(e.target.value) }} className='border' type="text" placeholder='enter your degree' />
                <label className='border' htmlFor="">
                    <h1>start date</h1>
                    <input onChange={(e) => { setStartDate(e.target.value) }} type="Date" />
                </label>
                <label className='border' htmlFor="">
                    <h1> end date</h1>
                    <input onChange={(e) => { setStartDate(e.target.value) }} type="Date" />
                </label>

                <textarea value={description} onChange={(e) => { setDescription(e.target.value) }} className='border' placeholder='enter description' name="" id=""></textarea>
                <button className='active:scale-95 bg-blue-600'> add edution</button>
            </form>

            <div >
                <button onClick={() => { generateDescription() }} className='active:scale-95 bg-orange-500'>genrate with ai</button>
            </div>
        </div>
    )
}

export default page