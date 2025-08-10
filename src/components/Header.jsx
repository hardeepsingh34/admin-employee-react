

const Header = (props) => {
  const handleLogOut = ()=>{
    props.handleLogOut(null);
    localStorage.removeItem('loggedInUser');
    window.location.reload(true);
  }
  return (
        <div className='flex justify-between '>
            <div className='flex flex-col items-start'>
                <p className='text-2xl'>Hello</p>
                <p className='text-3xl'>{props.data.firstname} 👋</p>
            </div>
            <button className='bg-[#cbd0d7] neumorphic neumorphic-inset px-4 h-12  rounded-sm'
            onClick={handleLogOut}
            >
                Log out
            </button>
        </div>
  )
}

export default Header