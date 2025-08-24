'use client'
import { useState } from 'react'
const items=[
  {q:'What is the GRID?',a:'A coordinated network of agents, models, data, tools, and compute that composes intelligence to deliver AGI‑level output.'},
  {q:'How does routing work?',a:'Queries split into atomic tasks and are routed to the most capable intelligence; results are merged for the final answer.'},
  {q:'Token‑level routing?',a:'Route tokens across models to raise accuracy and lower cost.'},
  {q:'How are builders rewarded?',a:'Stake $SENT and rewards flow to what users actually use.'},
]
export default function FAQ(){
  const [open,setOpen]=useState<number|null>(0)
  return (<div className='mx-auto max-w-3xl'>
    {items.map((it,idx)=>(<div key={idx} className='mb-3 overflow-hidden rounded-xl border border-white/10'>
      <button onClick={()=>setOpen(open===idx?null:idx)} className='w-full bg-[#101726] px-5 py-4 text-left font-medium'>{it.q}</button>
      <div className={`px-5 transition-all duration-300 ${open===idx?'max-h-40 opacity-100':'max-h-0 opacity-0'} overflow-hidden`}><p className='p py-4'>{it.a}</p></div>
    </div>))}
  </div>)
}
