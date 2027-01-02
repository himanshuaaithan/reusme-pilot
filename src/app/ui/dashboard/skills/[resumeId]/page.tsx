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
            const response = await axios.get('https://resumepilot-pgi3.onrender.com/api/auth/me');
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

        const resume = await axios.post(`https://resumepilot-pgi3.onrender.com/api/resume/updateResume/${resumeId}`, {
            language: {
                skills: lang
            }
        })

        console.log(`this is skillss update response ------------>`, resume)

        router.push(`/ui/dashboard/education/${resumeId}`)
    }
    async function generateSkill() {
        console.log('skills creating ---->')
        const response = await axios.get(`https://resumepilot-pgi3.onrender.com/api/ai/genrateSkills/${resumeId}`, {
            params: { role: user.data.role }
        })

        console.log(`this is the generate skills---->`, response)
        setLang(JSON.parse(response.data.data))
    }


    return (
        <main className='flex min-h-screen items-center justify-center bg-white px-4 py-12 text-black'>
            <div className='w-full max-w-xl rounded-2xl border border-neutral-200 p-6 shadow-lg sm:p-8'>
                <h1 className='text-3xl font-extrabold'>Skills</h1>
                <p className='mt-1 mb-6 text-neutral-500'>Add your skills one by one, or generate them with AI.</p>

                <form onSubmit={(e) => { submitHandler(e) }} className='flex gap-2'>
                    <input value={skill} onChange={(e) => { setSkill(e.target.value) }} className='min-w-0 flex-1 rounded-lg border border-neutral-300 px-4 py-3 outline-none placeholder:text-neutral-400 focus:border-black focus:ring-1 focus:ring-black' type="text" aria-label='Skill' placeholder='e.g. JavaScript' />
                    <button className='rounded-lg bg-black px-6 font-semibold text-white hover:cursor-pointer hover:bg-neutral-800 active:scale-95'>Add</button>
                </form>

                <div className='mt-5 flex min-h-24 flex-wrap content-start gap-2 rounded-lg border border-dashed border-neutral-300 p-3'>
                    {lang?.length === 0 && <p className='m-auto text-sm text-neutral-400'>No skills added yet</p>}
                    {lang?.map((item, idx) => {
                        return (
                            <span key={idx} className='flex h-fit items-center gap-2 rounded-full border border-black py-1 pl-4 pr-2 text-sm font-medium'>
                                {item}
                                <button type='button' aria-label={`Remove ${item}`} className='flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs text-white hover:cursor-pointer' onClick={() => { deltelang(idx), console.log(idx) }}>✕</button>
                            </span>
                        )
                    })}
                </div>

                <button onClick={() => { skillUpdate() }} className='mt-6 w-full rounded-lg bg-black py-3 font-semibold text-white transition hover:cursor-pointer hover:bg-neutral-800 active:scale-95'>Add skills to resume</button>
                <button onClick={() => { generateSkill() }} className='mt-3 w-full rounded-lg border border-black bg-white py-3 font-semibold text-black transition hover:cursor-pointer hover:bg-neutral-100 active:scale-95'>Generate with AI</button>
            </div>
        </main>
    )
}

export default page