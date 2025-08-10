import React, { useContext, useState } from 'react'
import { Formik, useFormik,Field } from 'formik'
import { object,string,date } from 'yup';
import { authContext } from '../AuthProvider';
import Loader from './Loader';



const CreateTaskList = () => {
  
  const authData = useContext(authContext);
  const [loading, setLoading] = useState(false);

      const userSchema= object({
      taskTitle: string().required(),
      date: date().required(),
      asignTo:string().required(),
      category: string().required()
    });
    
    
  
    const formik = useFormik({
    initialValues:{
      taskTitle:"",
      asignTo:"",
      category:"",
    
    },
    validationSchema: userSchema,
    
    onSubmit: (values)=>{ 
     const newTask={title:values.taskTitle ,
        description: values.description,
        date: values.date,
        category: values.category,
         active:false, new_task:true, failed:false, completed:false}; 
        
        const data = JSON.parse(localStorage.getItem('employees'))
        console.log(data);
        data.forEach(function(elem){
            elem.taskSummary.new_task++
         if(elem.firstname == values.asignTo){
          elem.tasks.push(newTask);
          console.log(elem);
         }
        }
      )
        console.log(data);
        localStorage.setItem('employees', JSON.stringify(data));
        localStorage.removeItem('loggedInUser');
         setLoading(true)
  setTimeout(
   ()=>{
     setLoading(false);
      window.location.reload(true);
   },1000)
       }
    });
    
  return (
  
  <>
  {loading ? <Loader/> :""}
  <div >

    <Formik >
            <form className='bg-[#d2d7dd] flex  justify-between mt-7' >
                <div className='flex flex-col   items-center p-4 px-10' >
                    <div>
                <p className='text-xl my-2'>Task Title</p>
             < Field
              type="text"
              name="taskTitle"
              value= {formik.values.email}
              onChange={formik.handleChange}
              placeholder='Make a UI design'
              className= "  neumorphic py-2 px-4 w-[600px] rounded-sm outline-none mb-4  text-black "
              />
             </div>
             
               
               <div>
                <p className='text-xl my-2'>Date</p>
             < Field
              type="text"
              name="date"
              value= {formik.values.date}
              onChange={formik.handleChange}
              placeholder='dd/mm/yyyy'
              className= "  neumorphic py-2 px-4 w-[600px] rounded-sm outline-none mb-4  text-black "
              />
             </div>
               <div>
                <p className='text-xl my-2'>Asign to</p>
             < Field
              type="text"
              name="asignTo"
              value= {formik.values.asignTo}
              onChange={formik.handleChange}
              placeholder='employee name'
              className= "  py-2 neumorphic px-4 w-[600px] rounded-sm outline-none mb-4  text-black "
              />
             </div>
              <div>
                <p className='text-xl my-2'>Category</p>
             < Field
              type="text"
              name="category"
              value= {formik.values.category}
              onChange={formik.handleChange}
              placeholder='design, dev, etc'
              className= "  py-2 neumorphic px-4 w-[600px] rounded-sm outline-none  mb-4  text-black "
              />
             </div>
                </div>
                
             
              
              <div className=' p-4'>
                <div>
                    <p className='text-xl my-2'>Description</p>
                    <textarea name="description" 
                    value={formik.values.description} 
                    onChange={formik.handleChange} 
                    className='h-[270px] w-[630px] neumorphic outline-none rounded-sm p-2 text-md'
                    >

                    </textarea>
                </div>
<div >
                 <button 
              type='submit'
              name="login"
              onClick={formik.handleSubmit}
              className=" w-[630px] h-14 neumorphic rounded-sm my-4 text-2xl bg-[#6bcfaa] hover:bg-[#6bc8a6] neumorphic-inset2"
              >
                Create Task
              </button>
             </div>
                </div>
                </form>
                
                </Formik>

  <div className='bg-[#d2d7dd] mt-6 p-6'>
     <div className='h-14 w-full bg-[#e28888] flex justify-between text-xl p-3 px-6 rounded-sm mb-3'>
      <p>Employee Name </p>
      <p >New Task</p>
      <p>Active Task</p>
      <p>Completed</p>
      <p>Failed</p>
    </div>
    <div className=' h-[230px]  rounded-sm overflow-x-auto '> 
     
    {authData.employees.map(function(elem){
      return(<div className='h-14 w-full neumorphic border-1 smbox flex justify-between text-xl p-3 px-6 rounded-sm mb-3 '>
      <p className='text-black'>{elem.firstname} </p>
      <p className='text-blue-500'>{elem.taskSummary.new_task} </p>
      <p className='text-yellow-800'>{elem.taskSummary.active} </p>
      <p>{elem.taskSummary.completed}</p>
      <p className='text-red-500'>{elem.taskSummary.failed} </p>
    </div>
    )
    })
    }
   
     
   
   </div>
  </div>
   
         
  </div></>
  )
}

export default CreateTaskList