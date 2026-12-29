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

        const resume = await axios.post(`http://localhost:3000/api/resume/updateResume/${resumeId}`, {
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
    return (
        <div>
            <form onSubmit={(e) => { submitHandler(e) }} action="">
                <input onChange={(e) => { setName(e.target.value) }} type="text" placeholder='name' />
                <input onChange={(e) => { setEmail(e.target.value) }} type="text" placeholder='email' />
                <input onChange={(e) => { setgithubURl(e.target.value) }} type="text" placeholder='git hub url' />
                <button className='bg-red-500'>create profile</button>
            </form>
        </div>
    )
}



export default page