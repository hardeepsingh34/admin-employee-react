import React from 'react'

const CompletedTask = (props) => {
  return (  
  <div id={props.Completed} className='bg-[#e0e5ec] mbox neumorphic flex-shrink-0 flex flex-col items-start w-[25%] mt-14 h-[85%] mr-10 my-20 rounded-2xl p-7'>
         <div className='flex justify-between w-[100%]'>
               <div className='bg-[#7be6bf] neumorphic px-5 py-2 h-10 rounded-sm'>{props.data.category}</div>
            <div>
                {props.data.date}
            </div>
         </div>
         <div>
            <p className='text-3xl mt-7'>{props.data.title}</p>
            <p className='mt-2'>{props.data.description}</p>
         </div>
         <button className=' bg-[#8fee8a] neumorphic-inset2 neumorphic p-2 mt-4 rounded-sm'>Completed</button>
        </div>
  )
}

export default CompletedTask