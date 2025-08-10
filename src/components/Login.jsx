import React from 'react'
import { Formik ,useFormik, Field} from "formik";
import {object,string } from "yup";
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment,incrementByAmount,reset } from '../features/counter/counterslice';
import { useState } from 'react';

const Login = (props) => {
const [amount, setAmount] = useState(0);


  const userSchema= object({
  email: string().email().required(),
  password: string().required(),
});


const formik = useFormik({
initialValues:{
  email:"",
  password:"",

},
validationSchema: userSchema,

onSubmit: (values)=>{
//   fetch('https://reacttest.free.beeceptor.com/login',
//   {
//     method:'POST',
//     headers:{"Content-Type":"application/json" },
//     body:JSON.stringify(formik.values)
//   }).then(( response)=>{
//     // response.json()
//  response.json()
//   }).then((json)=> console.log(json));

console.log(values);
props.handleLogin(formik.values.email, formik.values.password)
}
});
const count = useSelector((state)=> state.counter.value)
const dispatch =useDispatch();
function handlerIncrementClick(){
dispatch(increment());
}
function handleDecrimentClick(){
dispatch(decrement());
}
function handleResetClick(){
  dispatch(reset());
}
function handleIcrementByValueClick(){
  dispatch(incrementByAmount(amount));
}
  return (
<>

    <div className='flex w-screen absolute left-0 top-0  h-screen items-center justify-center bg-[#e0e5ec]'>
     
      <div className='neumorphic h-96 bg-[#e0e5ec] p-32  rounded-2xl flex justify-center items-center'  >
        <Formik>
        <form className='flex flex-col w-3xs  items-center' action="POST">
          < Field
          type="text"
          name="email"
          value= {formik.values.email}
          onChange={formik.handleChange}
          placeholder='Enter Your email'
          className="outline-none bg-[#e0e5ec]  neumorphic w-80 px-6 text-2xl text-black rounded-4xl h-14 my-4 "
          />{
        formik.errors.email || formik.touched.email ? <p style={{color:"red"}}>{formik.errors.email}</p> :""
      }
            <Field
                  type="password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  name="password"
                  placeholder="Enter Password"
                  className="outline-none mx-7 neumorphic w-80 px-6 text-2xl bg-[#e0e5ec] text-black rounded-4xl h-14 my-4 "
                />{
        formik.errors.password || formik.touched.password ? <p style={{color:"red"}}>{formik.errors.password}</p> :""
      }
          <button 
          type='submit'
          name="login"
          onClick={formik.handleSubmit}
          className='bg-[#e0e5ec] neumorphic neumorphic-inset  text-black text-2xl rounded-xlborder-2 w-80 px-6 rounded-4xl h-14 my-4 border-emerald-600'
          >
            Log in
          </button>
            </form>
            </Formik>
      </div>
       <div className='bg-gray-300 text-white  w-[0vw] p-4 invisible'>
  <button onClick={handlerIncrementClick} className='bg-amber-500 w-[6vw] rounded-sm p-2'>+</button>
  <p className='bg-gray-600 w-[6vw] my-2 rounded-sm p-2'>count:{count}</p>
  <button onClick={handleDecrimentClick} className='bg-amber-500 w-[6vw] rounded-sm p-2'>-</button>
  <button onClick={handleResetClick} className='bg-amber-500 w-[6vw] rounded-sm p-2'>Reset</button>
  <input type="number" 
  value={amount}
  onChange={(e)=> setAmount(e.target.value)}
   />
   <button onClick={handleIcrementByValueClick} className='bg-amber-500 w-[6vw] rounded-sm p-2'>IncreByValue</button>
</div>
    </div></>
  )
}

export default Login