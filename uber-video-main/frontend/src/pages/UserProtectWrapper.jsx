import React, { useContext, useEffect, useState } from 'react'
import { UserDataContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const UserProtectWrapper = ({
    children
}) => {
    const token = localStorage.getItem('token')
    const navigate = useNavigate()
    const { user, setUser } = useContext(UserDataContext)
    const [ isLoading, setIsLoading ] = useState(true)

    useEffect(() => {
        if (!token) {
            navigate('/login')
            return undefined
        }

        let cancelled = false
        axios.get(`${import.meta.env.VITE_BASE_URL}/users/profile`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
            timeout: 12000
        }).then(response => {
            if (!cancelled && response.status === 200) {
                setUser(response.data)
                setIsLoading(false)
            }
        })
            .catch(() => {
                if (cancelled) return
                localStorage.removeItem('token')
                navigate('/login')
            })

        return () => { cancelled = true }
    }, [ navigate, setUser, token ])

    if (isLoading) {
        return (
            <div>Loading...</div>
        )
    }

    return (
        <>
            {children}
        </>
    )
}

export default UserProtectWrapper
