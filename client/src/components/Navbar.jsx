import React, { useState } from 'react'
import { assets, menuLinks } from '../assets/assets'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import { toast } from 'react-hot-toast'
import { motion } from 'motion/react'

const Navbar = () => {

    const { setShowLogin, user, setShowLogoutConfirm, isOwner, axios, setIsOwner, searchTerm, setSearchTerm } = useAppContext()

    const location = useLocation()
    const [open, setOpen] = useState(false)
    const navigate = useNavigate()

    const handleSearchSubmit = (e) => {
        e.preventDefault()
        if (location.pathname !== '/cars') {
            navigate('/cars')
        }
    }

    const changeRole = async () => {
        try {
            const { data } = await axios.post('/api/owner/change-role')
            if (data.success) {
                setIsOwner(true)
                if (user) {
                    user.role = 'owner'
                }
                toast.success(data.message)
                navigate('/owner')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    return (
        <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className={`flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 text-gray-600 border-b border-borderColor relative transition-all ${location.pathname === "/" && "bg-light"}`}>

            <Link to='/' className='mr-6 md:mr-10 lg:mr-12 shrink-0'>
                <motion.img whileHover={{ scale: 1.05 }} src={assets.logo} alt="logo" className="h-10 md:h-11" />
            </Link>
            <div className={`max-sm:fixed max-sm:h-screen max-sm:w-full max-sm:top-16 max-sm:border-t border-borderColor right-0 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 max-sm:p-4 transition-all duration-300 z-50 ${location.pathname === "/" ? "bg-light" : "bg-white"} ${open ? "max-sm:translate-x-0" : "max-sm:translate-x-full"}`}>
                {menuLinks.map((link, index) => (
                    <Link key={index} to={link.path}>
                        {link.name}
                    </Link>
                ))}
                <form onSubmit={handleSearchSubmit} className='hidden lg:flex items-center text-sm gap-2 border border-borderColor px-3 rounded-full max-w-56'>
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
                        placeholder="Search products"
                    />
                    {searchTerm && (
                        <button
                            type="button"
                            onClick={() => setSearchTerm('')}
                            className="cursor-pointer text-gray-400 hover:text-gray-600 focus:outline-none flex items-center justify-center text-xs"
                            title="Clear search"
                            aria-label="Clear search"
                        >
                            ✕
                        </button>
                    )}
                    <button type="submit" className="cursor-pointer">
                        <img src={assets.search_icon} alt="search" />
                    </button>
                </form>

                <div className='flex max-sm:flex-col items-start sm:items-center gap-6'>
                    <button onClick={() => isOwner ? navigate('/owner') : changeRole()} className="cursor-pointer">{isOwner ? 'Dashboard' : 'List cars'}</button>

                    <button onClick={() => { if (user) { setOpen(false); setShowLogoutConfirm(true); } else { setShowLogin(true); } }} className="cursor-pointer px-8 py-2 bg-primary hover:bg-primary-dull transition-all text-white rounded-lg">{user ? 'Logout' : 'Login'}</button>
                </div>
            </div>

            <button className='sm:hidden curser-pointer' aria-label="Menu" onClick={() => setOpen(!open)}>
                <img src={open ? assets.close_icon : assets.menu_icon} alt="menu" />
            </button>
        </motion.div>
    )
}
export default Navbar
