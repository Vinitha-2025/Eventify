import { useState } from 'react'
import {Link} from 'react-router-dom'
import { AnimatePresence, motion} from 'framer-motion'
import { useAuth } from '../context/AuthContext'

function Navbar(){

    const [menuOpen,setmenuOpen]=useState(false)
    const {user,logout,load} = useAuth()

    const handleMenu=()=>{
        setmenuOpen(!menuOpen)
    }

    const handleLogout=async()=>{
        try{
            await logout()
            setmenuOpen(false)
        }catch(error){
            console.log("Logout Error:",error)
        }
    }

    return(
        <div className='px-5 py-3 z-50 sticky top-0 bg-white'>
            <div className='flex relative justify-between items-center gap-3'>
            <header className="shrink-0">
                <p className='whitespace-nowrap font-bold text-violet-900 text-xl md:text-2xl lg:text-3xl'><span className='rounded-md bg-violet-700  text-white px-1'>🎉</span> Eventify</p>
            </header>

            {/* Desktop Menu */}
            <nav className='lg:flex justify-around text-base lg:text-lg gap-5 hidden whitespace-nowrap'>
                <Link className='text-violet-950 hover:text-violet-600 font-semibold hover:cursor-pointer transition-colors' to="/">Home</Link>
                <Link className='text-violet-950 hover:text-violet-600 font-semibold hover:cursor-pointer transition-colors' to="/howitwork">How it Works</Link>
                <Link className='text-violet-950 hover:text-violet-600 font-semibold hover:cursor-pointer transition-colors' to="/events">Events</Link>
                <Link className='text-violet-950 hover:text-violet-600 font-semibold hover:cursor-pointer transition-colors' to="/feature">Featured Events</Link>
                <Link className='text-violet-950 hover:text-violet-600 font-semibold hover:cursor-pointer transition-colors' to="/contact">Contact</Link>
            </nav>
            <div className='lg:flex hidden justify-around gap-3 items-center whitespace-nowrap'>
                {
                    !load && (
                        user ? (
                            <div className="flex items-center gap-3">
                                <span className='text-violet-900 font-semibold max-w-28 truncate'>Hi, {user.displayName || user.email}</span>
                                <Link to="/myorder" className="text-violet-900 font-semibold hover:text-violet-600"> My Bookings </Link>
                                <button onClick={handleLogout} className='border-violet-800 border-2 px-4 rounded-full py-1 text-violet-800 hover:bg-violet-800 hover:text-white transition-colors'>
                                    Logout
                                </button>
                            </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <button className='border-violet-800 border-2 px-4 rounded-full py-1 hover:bg-violet-800 hover:text-white text-violet-800 transition-colors'>
                                <Link to="/login">Login</Link>
                            </button>
                            <button className='border-violet-800 border-2 px-4 rounded-full py-1 text-white bg-violet-800 hover:bg-white hover:text-violet-800 transition-colors'>
                                <Link to="/signup">Signup</Link>
                            </button>
                        </div>
                    )
                )}
            </div>

            <div className='hidden md:flex lg:hidden items-center ml-auto'>
                {!load && user && (
                    <span className='text-violet-900 font-semibold max-w-28 truncate whitespace-nowrap'>
                        Hi, {user.displayName || user.email}
                    </span>
                )}
            </div>

            {/* Mobile View Menu */}
            <div className='lg:hidden'>
            <div className='flex lg:hidden justify-around gap-5 items-center'>
                {
                    !load && (
                        user ? (
                            <button onClick={handleLogout} className=' hover:cursor-pointer border-violet-800 border-2 px-3 rounded-lg py-1 text-sm md:text-base hover:bg-violet-800 hover:text-white text-violet-800'>
                                Logout
                            </button>
                    ) : (
                        <button className=' hover:cursor-pointer border-violet-800 border-2 px-3 rounded-lg py-1 text-sm md:text-base hover:bg-violet-800 hover:text-white text-violet-800'>
                            <Link to="/login">Login</Link>
                        </button>
                    ))
                }
                <i onClick={handleMenu} className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'} hover:cursor-pointer text-xl`}></i>
            </div>
                    <AnimatePresence>
                        { menuOpen &&
                    <motion.section 
                    initial={{opacity:0 ,x:100}} animate={{opacity:1, x:0}} transition={{duration:0.5, ease: "easeInOut"}} exit={{opacity:0,x:100}}
                    className='flex flex-col w-full absolute top-8.5 right-0 z-10 text-center gap-3 bg-white border border-violet-100 shadow-lg rounded-xl mt-2 p-3'>
                      <Link onClick={handleMenu} className='text-violet-500 hover:text-violet-900 font-semibold hover:cursor-pointer' to="/">Home</Link>
                      <Link onClick={handleMenu} className='text-violet-500 hover:text-violet-900 font-semibold hover:cursor-pointer' to="/howitwork">How it Works</Link>
                      <Link onClick={handleMenu} className='text-violet-500 hover:text-violet-900 font-semibold hover:cursor-pointer' to="/events">Events</Link>
                      <Link onClick={handleMenu} className='text-violet-500 hover:text-violet-900 font-semibold hover:cursor-pointer' to="/feature">Featured Events</Link>
                      <Link onClick={handleMenu} className='text-violet-500 hover:text-violet-900 font-semibold hover:cursor-pointer' to="/contact">Contact</Link>
                      {
                        user && (
                            <Link onClick={handleMenu} to='/myorder' className='text-violet-500 hover:text-violet-900 font-semibold'>My Bookings</Link>
                        )
                      }{
                        !user && (
                            <Link onClick={handleMenu} to='/signup' className='text-violet-500 hover:text-violet-900 font-semibold'>Signup</Link>
                        )
                      }
                    </motion.section>
                }
                    </AnimatePresence>
            </div>
        </div>
                
        </div>
    )
}

export default Navbar