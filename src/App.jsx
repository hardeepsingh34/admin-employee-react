import './App.css'
import Login from './components/Login'
import SignUp from './components/SignUp'
import Dashboard from './components/Dashboard'
import AdminDashboard from './components/AdminDashboard'
import {  useContext, useEffect,  useState } from 'react'
import { authContext } from './AuthProvider'
// import { setLocalStorage } from './LocalStorage'
//  setLocalStorage();

function App() {
const [user, setUser] = useState(null);
const [data, setData] = useState(null);
const authData = useContext(authContext);

 



useEffect(()=>{
  var loggedInUser = localStorage.getItem("loggedInUser");
if(loggedInUser){
  const userData = JSON.parse(loggedInUser);
      setUser(userData.role);
      setData(userData.data);
}
      
},[]);


const handleLogOut = (userValue) =>{

 setUser(userValue);
 }

const handleLogin = (email, password)=>{
if(authData ){
  const employee = authData.employees.find((e)=> email== e.email && e.password == password);
  const admin = authData.admin.find((e)=> email== e.email && e.password == password);
  if(employee){
     setUser('employee');
    setData(employee);
    localStorage.setItem("loggedInUser", JSON.stringify({role:'employee',data:employee}))
  }
  else if( admin){
  setUser('admin')
  setData(admin);
    localStorage.setItem("loggedInUser", JSON.stringify({role:'admin',data:admin}))
}}else{
  console.log("Invalid Crediatials")
}
}
console.log(user);
  return (
    <>

    {!user ? <Login  handleLogin={handleLogin}/>: (
    user =='admin' ?  <AdminDashboard  handleLogOut={handleLogOut} data={data}/>  : <Dashboard handleLogOut={handleLogOut} data={data}/>) }

    </>
  )
}


export default App


