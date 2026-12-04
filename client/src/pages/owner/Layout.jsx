import React, { useEffect } from 'react'
import NavbarOwner from '../../components/owner/NavbarOwner'
import Sidebar from '../../components/owner/Sidebar'
import { Outlet } from 'react-router-dom'
import { useAppContext } from '../../context/AppContext'

const Layout = () => {
    const { isOwner, navigate, token } = useAppContext()

    useEffect(() => {
        // Only redirect if token was checked and user is definitively not an owner
        const storedToken = localStorage.getItem('token')
        if (!storedToken) {
            navigate('/')
        } else if (token && !isOwner) {
            navigate('/')
        }
    }, [isOwner, token])
    return (
        <div className='flex flex-col h-screen overflow-hidden'>
            <NavbarOwner />
            <div className='flex flex-1 min-h-0 overflow-hidden'>
                <Sidebar />
                <div className='flex-1 min-w-0 overflow-y-auto'>
                    <Outlet />
                </div>
            </div>
        </div>
    )
}

export default Layout