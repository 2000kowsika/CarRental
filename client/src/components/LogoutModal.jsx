import React, { useEffect } from 'react'
import { motion } from 'motion/react'
import { useAppContext } from '../context/AppContext'

const LogoutModal = () => {
    const { setShowLogoutConfirm, logout } = useAppContext()

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setShowLogoutConfirm(false)
            }
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [setShowLogoutConfirm])

    const handleConfirmLogout = () => {
        setShowLogoutConfirm(false)
        logout()
    }

    return (
        <div
            onClick={() => setShowLogoutConfirm(false)}
            className='fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs'
            role='dialog'
            aria-modal='true'
            aria-labelledby='logout-modal-title'
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className='bg-white rounded-2xl shadow-2xl border border-gray-100 max-w-sm w-full p-6 text-center'
            >
                <div className='w-14 h-14 mx-auto mb-4 rounded-full bg-red-50 border border-red-100 text-red-600 flex items-center justify-center'>
                    <svg
                        xmlns='http://www.w3.org/2000/svg'
                        viewBox='0 0 24 24'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth='2'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        className='w-7 h-7'
                        aria-hidden='true'
                    >
                        <path d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' />
                        <polyline points='16 17 21 12 16 7' />
                        <line x1='21' x2='9' y1='12' y2='12' />
                    </svg>
                </div>

                <h2 id='logout-modal-title' className='text-xl font-bold text-gray-900'>
                    Confirm Logout
                </h2>
                <p className='text-sm text-gray-500 mt-1.5'>
                    Are you sure you want to logout?
                </p>

                <div className='flex items-center gap-3 mt-6'>
                    <button
                        type='button'
                        onClick={() => setShowLogoutConfirm(false)}
                        className='flex-1 px-4 py-2.5 rounded-lg border border-borderColor bg-slate-50 hover:bg-slate-100 text-gray-700 text-sm font-medium transition-colors cursor-pointer'
                    >
                        Cancel
                    </button>
                    <button
                        type='button'
                        onClick={handleConfirmLogout}
                        className='flex-1 px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer'
                    >
                        Yes, Logout
                    </button>
                </div>
            </motion.div>
        </div>
    )
}

export default LogoutModal
