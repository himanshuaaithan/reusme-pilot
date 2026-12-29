'use client'
import axios from 'axios'
import React, { useEffect, useEffectEvent, useState } from 'react'
import { useParams } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import { addUser } from '@/store/userSlice'
import { useRouter } from 'next/navigation'

type Props = {}

const page = (props: Props) => {
    const router = useRouter()
    const dispatch = useDispatch()
    const params = useParams()
    const resumeId = params.resumeId
    const [lang, setLang] = useState<string[]>([])
    const [skill, setSkill] = useState('')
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
        setLang(prev => [...prev, skill])
        setSkill('')
    }

    async function deltelang(idx: number) {
        const newlang = [...lang];
        newlang.splice(idx, 1)
        setLang(newlang)
    }

    async function skillUpdate() {

        const resume = await axios.post(`http://localhost:3000/api/resume/updateResume/${resumeId}`, {
            language: {
                skills: lang
            }
        })

        console.log(`this is skillss update response ------------>`, resume)

        router.push(`/ui/dashboard/education/${resumeId}`)
    }
    async function generateSkill() {
        console.log('skills creating ---->')
        const response = await axios.get(`http://localhost:3000/api/ai/genrateSkills/${resumeId}`, {
            params: { role: user.data.role }
        })

        console.log(`this is the generate skills---->`, response)
        setLang(JSON.parse(response.data.data))
    }


    return (
        <div>
            <form onSubmit={(e) => { submitHandler(e) }}>
                <input value={skill} onChange={(e) => { setSkill(e.target.value) }} type="text" placeholder='enter you lang' />
                <button>add lang</button>
            </form>

            <div>
                {lang?.map((item, idx) => {
                    return <h1>{item}<span className='bg-red-500' onClick={() => { deltelang(idx), console.log(idx) }} >cut</span></h1>
                })}
            </div>

            <div>
                <button onClick={() => { skillUpdate() }} className='bg-orange-400 p-1 '>add skill in rseume</button>
            </div>
            <div>
                <button onClick={() => { generateSkill() }} className='bg-blue-600 p-1 '>genrate skill </button>
            </div>
        </div>
    )
}

export default page

