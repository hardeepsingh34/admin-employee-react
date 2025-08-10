import React, { useState } from 'react'
import TaskList from './TaskList'
import Header from './Header'
import Loader from './Loader'
// import {motion} from 'motion/react'
const Dashboard = (props) => {
  const [acceptedtask, setAcceptedtask] = useState(null);
  const [completedtask, setCompletedtask] = useState(null);
  const [newtask, setNewtask] = useState(null);
  const [failedtask, setFailedtask] = useState(null);
  const [loading, setLoading] = useState(false);
  const [act, setAct] =useState(props.data.taskSummary.active);
  const [comp, setComp] = useState(props.data.taskSummary.completed);
  const [fail, setFail] =useState(props.data.taskSummary.failed);
  const [newT, setNewT]=useState(props.data.taskSummary.new_task);

 
  const loader = (value)=>{
    setLoading(value);
  }
  const handleAcceptedTask= ()=>{
    setAcceptedtask("acceptBg")
      setTimeout(()=>{
      setAcceptedtask(null)
      },2000)
  
  }
  function handleFailedTask(){
    setFailedtask("failedBg")
      setTimeout(()=>{
      setFailedtask(null)
      },2000)
  }
  function handleNewTask(){
    setNewtask("newtaskBg")
      setTimeout(()=>{
      setNewtask(null)
      },2000)
  }
  function handleCompletedTask(){
    setCompletedtask("completedBg")
      setTimeout(()=>{
      setCompletedtask(null)
      },2000)
  }
  //initial={{y:0, rotate:-2}} animate={{y:[0,100,100,0,0],x:[0,0,100,100,0],rotate:[10,-50,40,0]}} transition={{duration:1, repeat:3,ease:'anticipate'}}
  return (
    <div className='bg-[#e0e5ec] text-black h-screen w-screen absolute top-0 left-0 p-16'>
        {loading ? <Loader/>:''}
   <Header handleLogOut={props.handleLogOut} data={props.data}/>
  
      <div className=' h-[90vh] mindex'>
        
          <div className='flex h-[23%]  '>
         
            <div onClick={handleAcceptedTask}  className='bg-[#89f299] neumorphic-inset2 neumorphic mt-8 flex flex-col w-[23%] h-[80%] rounded-2xl items-start  px-16 text-3xl py-7 mr-10'>
            <p>{act}</p>
            <p>Accepted Task</p>
        </div>
         <div onClick={handleCompletedTask} className='bg-[#d9e787] neumorphic-inset2 neumorphic mt-8 flex flex-col w-[23%] h-[80%] rounded-2xl items-start px-16 text-3xl py-7 mr-10'>
            <p>{comp}</p>
            <p>Completed Task</p>
        </div>
         <div onClick={handleFailedTask} className='bg-[#e7ad87] neumorphic-inset2 neumorphic mt-8 flex flex-col w-[23%] h-[80%] rounded-2xl items-start px-16 text-3xl py-7 mr-10'>
            <p>{fail}</p>
            <p>Failed Task</p>
        </div> 
         <div onClick={handleNewTask} className='bg-[#79a7e8] neumorphic-inset2 mt-8 neumorphic flex flex-col w-[23%] h-[80%] rounded-2xl items-start px-16 text-3xl py-7'>
            <p>{newT}</p>
            <p>New Task</p>
        </div>
        
        </div>
        <div className='tasklistContainer h-[60%] w-full pl-7 flex overflow-x-scroll mt-6 flex-nowrap  '>
            <TaskList loader={loader} setAct={setAct} setComp={setComp} setFail={setFail} setNewT={setNewT} Accept={acceptedtask} Failed={failedtask} New_task={newtask} Completed={completedtask} data={props.data}/>
        </div>
      </div>
    </div>
  )
}

export default Dashboard