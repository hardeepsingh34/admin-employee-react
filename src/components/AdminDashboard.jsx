import React from 'react'
import Header from './Header'
import CreateTaskList from './CreateTaskList'

const AdminDashboard = (props) => {
  return (
    <>
     <div className='bg-[#e0e5ec] text-black h-[110vh] w-screen absolute top-0 left-0 p-16'>
    <Header handleLogOut={props.handleLogOut} data={props.data}/>
    <CreateTaskList/>

    </div> 
    </>
  )
}

export default AdminDashboard