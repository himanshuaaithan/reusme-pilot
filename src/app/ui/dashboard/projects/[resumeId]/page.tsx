'use client'
import axios from 'axios'
import React, { useState } from 'react'
import { useParams } from 'next/navigation'

type Props = {}

const page = (props: Props) => {
    const params = useParams()
    const resumeId = params.resumeId
    const [title, setTitle] = useState('')
    const [singaltach, setSingletach] = useState('')
    const [tachStack, setTachStack] = useState<string[]>([])
    const [description, setDescription] = useState("")

    async function submitHandler(e: any) {
        e.preventDefault()

        console.log('resume is updateing now')
        const resume = await axios.post(`http://localhost:3000/api/resume/updateResume/${resumeId}`, {
            projects: {
                title: title,
                tachStack: tachStack,
                description: description
            }
        })

        console.log(`resuem is updating`, resume)

    }

    async function generateDescription() {
        console.log('ai creating respone ')
        const response = await axios.post(`http://localhost:3000/api/ai/projectDescription`, {
            projects: {
                title: title,
                tachStack:tachStack
            }
        })

        console.log(`ai create response ------->`, response.data.data)
        setDescription(response.data.data)
    }

    return (
        <div>
            <form onSubmit={(e) => { submitHandler(e) }} className='flex flex-col w-50'>
                <input onChange={(e) => { setTitle(e.target.value) }} className='border' type="text" placeholder='enter your title' />
                <input onChange={(e) => { setSingletach(e.target.value) }} type="text" placeholder='enter your teach stack one by one' />
                <textarea value={description} onChange={(e) => { setDescription(e.target.value) }} className='border' placeholder='enter description' name="" id=""></textarea>
                <button  className='active:scale-95 bg-blue-600'> add project</button>
            </form>

            <button onClick={() => { setTachStack(prev => [...prev, singaltach]) }} className='bg-red-400'>add techstack</button>

            <div >
                <button onClick={() => { generateDescription() }} className='active:scale-95 bg-orange-500'>genrate with ai</button>
            </div>


            <div>
                {tachStack?.map((item) => {
                    return <h1>{item}</h1>
                })}
            </div>
        </div>
    )
}

export default page