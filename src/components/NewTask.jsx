import React from 'react'
import { useState } from 'react'
const NewTask = (props) => {
   
   const [newT , setnewT] = useState(true);
const [active , setActive] = useState({
      actbtn: true,
      fail: false,
      comp: false
   } )
let acceptid = null;
if(!newT){
if(active.comp){
    acceptid=props.Completed;
}else if(active.fail){
   acceptid=props.Failed;
}else{
    acceptid = props.Accept;
}
}else{
   acceptid= props.New_task;
}
console.log(props.A);
  const handleMarkCompleted= ()=>{
  
   setActive({actbtn:false,comp:true, fail:false })
   const data = JSON.parse(localStorage.getItem('employees'))
   console.log(props.emp);
   data.forEach(
      function(elem){
         if(elem.firstname == props.emp){
           props.setAct(--elem.taskSummary.active) 
           props.setComp(++elem.taskSummary.completed) 
          elem.tasks.forEach(function(item){
        if((item.title) == (props.data.title)){
         console.log(item.title);
         item.active=false;
         item.new_task=false;
         item.completed=true;
         console.log(data);
            }
          })
         }}
       
   )
  localStorage.setItem('employees', JSON.stringify(data));

  }


  const handleMarkFailed= ()=>{
   
    setActive({actbtn:false,comp:false, fail:true })
   const data = JSON.parse(localStorage.getItem('employees'))
   console.log(props.emp);
   data.forEach(
      function(elem){
         if(elem.firstname == props.emp){
            props.setAct(--elem.taskSummary.active) 
            props.setFail(++elem.taskSummary.failed)    
          elem.tasks.forEach(function(item){
        if((item.title) == (props.data.title)){
         console.log(item.title);
         item.active=false;
         item.new_task=false;
         item.failed=true;
         console.log(data);
            }
          })
         }}
   )
  localStorage.setItem('employees', JSON.stringify(data));

  }
  

     const handleAcceptTask= ()=>{
     setnewT(false)
   const data = JSON.parse(localStorage.getItem('employees'))
   console.log(props.emp);
   data.forEach(
      function(elem){
         if(elem.firstname == props.emp){
            props.setAct(++elem.taskSummary.active)
            props.setNewT(--elem.taskSummary.new_task)
          elem.tasks.forEach(function(item){
        if((item.title) == (props.data.title)){
         console.log(item.title);
         item.active=true;
         item.new_task=false;
         item.completed=false;
         console.log(data);
            }
          })
         }}
       
   )
  localStorage.setItem('employees', JSON.stringify(data));
  }
  return (
  <div id={acceptid} className='bg-[#e0e5ec] mbox neumorphic flex-shrink-0 flex flex-col items-start w-[25%] mt-14 h-[85%] mr-10 my-20 rounded-2xl p-7'>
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
         {newT ? <button onClick={handleAcceptTask} className='bg-[#8ac9ee] neumorphic-inset2 neumorphic p-2  rounded-sm mt-4'>Accept Task</button>
         :active.actbtn ? <div className='flex justify-between w-full'>
 
         <button onClick={handleMarkCompleted} className='bg-[#7be67b] neumorphic-inset2 neumorphic p-2 rounded-sm mt-4'>mark as completed</button>
         <button onClick={handleMarkFailed} className='bg-[#ee8a8a] neumorphic-inset2 neumorphic p-2 rounded-sm mr-3 mt-4'>mark as failed</button>
         </div> : '' }
          {active.fail ? <button className='bg-[#fb7777] neumorphic-inset2 neumorphic p-2 mt-4 rounded-sm'>Failed</button>
:''
         }
         {active.comp ? 
         <button className='bg-[#8fee8a] neumorphic-inset2 neumorphic p-2 mt-4 rounded-sm'>Completed</button>: ''

         }
          
         
        </div>
  )
}

export default NewTask