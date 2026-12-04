import React, { useState } from 'react'
import { assets, ownerMenuLinks } from '../../assets/assets';
import { useLocation, NavLink } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { toast } from 'react-hot-toast';

const Sidebar = () => {

    const { user, setUser, axios, fetchUser } = useAppContext()
    const location = useLocation()
    const [image, setImage] = useState('')
    const [isEditingName, setIsEditingName] = useState(false)
    const [adminNameInput, setAdminNameInput] = useState('')
    const [isSavingName, setIsSavingName] = useState(false)

    const startEditingName = () => {
        setAdminNameInput(user?.name || '')
        setIsEditingName(true)
    }

    const handleCancelEditName = () => {
        setIsEditingName(false)
        setAdminNameInput(user?.name || '')
    }

    const handleSaveName = async (e) => {
        e.preventDefault()
        const trimmed = adminNameInput.trim()
        if (!trimmed) {
            return toast.error("Admin name cannot be empty")
        }
        if (trimmed.length < 2) {
            return toast.error("Name must be at least 2 characters")
        }
        try {
            setIsSavingName(true)
            const { data } = await axios.post('/api/owner/update-name', { name: trimmed })
            if (data.success) {
                if (data.user) {
                    setUser(data.user)
                }
                await fetchUser()
                setIsEditingName(false)
                toast.success(data.message || "Admin name updated successfully")
            } else {
                toast.error(data.message || "Failed to update admin name")
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        } finally {
            setIsSavingName(false)
        }
    }

    const updateImage = async () => {
        try {
            const formData = new FormData()
            formData.append('image', image)

            const { data } = await axios.post('/api/owner/update-image', formData)

            if (data.success) {
                fetchUser()
                toast.success(data.message)
                setImage('')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)

        }
    }
    return (
        <div className='relative h-full overflow-y-auto shrink-0 flex flex-col items-center pt-8 pb-6 max-w-13 md:max-w-60 w-full border-r border-borderColor text-sm'>
            <div className='group relative'>
                <label htmlFor="image" className='cursor-pointer block relative'>
                    <img
                        src={image ? URL.createObjectURL(image) : user?.image || "http://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=300"}
                        alt="Profile"
                        className='h-9 md:h-14 w-9 md:w-14 rounded-full mx-auto object-cover'
                    />
                    <input
                        type="file"
                        id="image"
                        accept="image/*"
                        hidden
                        onChange={(e) => setImage(e.target.files[0])}
                    />

                    <div className='absolute hidden top-0 right-0 left-0 bottom-0 bg-black/20 rounded-full group-hover:flex items-center justify-center cursor-pointer'>
                        <img src={assets.edit_icon} alt="Edit" className='w-4 h-4' />
                    </div>
                </label>
            </div>

            {image && (
                <button className='absolute top-0 right-0 flex p-2 gap-1 bg-primary/10 text-primary cursor-pointer' onClick={updateImage}>Save <img src={assets.check_icon} width={13} alt="Check" />
                </button>
            )}

            {!isEditingName ? (
                <div className='mt-3 w-full px-2 grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 max-md:hidden'>
                    <div></div>
                    <p className='text-base font-medium text-gray-800 text-center truncate max-w-28'>{user?.name}</p>
                    <button
                        type='button'
                        onClick={startEditingName}
                        title='Edit Admin Name'
                        aria-label='Edit Admin Name'
                        className='justify-self-start inline-flex items-center justify-center p-1.5 rounded-full text-primary hover:text-primary-dull hover:bg-primary/10 hover:scale-110 transition-all duration-200 cursor-pointer shrink-0'
                    >
                        <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' className='w-4 h-4 shrink-0'>
                            <path d='m14.304 4.844 2.852 2.852M7 7H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4.5m2.409-9.91a2.017 2.017 0 0 1 0 2.853l-6.844 6.844L8 14l.713-3.565 6.844-6.844a2.015 2.015 0 0 1 2.852 0Z' />
                        </svg>
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSaveName} className='mt-2 w-full px-3 space-y-2 max-md:hidden'>
                    <input
                        type='text'
                        value={adminNameInput}
                        onChange={(e) => setAdminNameInput(e.target.value)}
                        placeholder='Enter admin name'
                        maxLength={60}
                        autoFocus
                        className='w-full px-2.5 py-1.5 text-xs border border-borderColor rounded-md outline-primary bg-white text-gray-800'
                    />
                    <div className='flex items-center justify-center gap-1.5'>
                        <button
                            type='submit'
                            disabled={isSavingName}
                            className='flex-1 px-2.5 py-1 bg-primary hover:bg-primary-dull text-white rounded text-xs font-medium cursor-pointer disabled:opacity-50'
                        >
                            {isSavingName ? 'Saving...' : 'Save'}
                        </button>
                        <button
                            type='button'
                            disabled={isSavingName}
                            onClick={handleCancelEditName}
                            className='flex-1 px-2.5 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded text-xs font-medium cursor-pointer'
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            <div className='w-full mt-4'>
                {ownerMenuLinks.map((link, index) => (
                    <NavLink
                        key={index}
                        to={link.path}
                        className={`relative flex items-center gap-2 w-full py-3 pl-4 first:mt-2 ${link.path === location.pathname ? 'bg-primary/10 text-primary' : 'text-gray-600'}`}
                    >
                        <img src={link.path === location.pathname ? link.coloredIcon : link.icon} alt={link.name} />
                        <span className='max-md:hidden'>{link.name}</span>
                        <div className={`${link.path === location.pathname ? 'bg-primary' : ''} w-1.5 h-8 rounded-l right-0 absolute`}></div>
                    </NavLink>
                ))}
            </div>
        </div>
    )
}

export default Sidebar