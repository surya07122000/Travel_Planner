import React from 'react'
import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function PrivateRoute({ children, roles }){
  const auth = useSelector(s => s.auth)
  if (!auth || !auth.token) return <Navigate to="/login" replace />
  if (roles && roles.length>0){
    const userRoles = (auth.user && auth.user.roles) || []
    const allowed = roles.some(r => userRoles.includes(r) || userRoles.includes('ROLE_'+r))
    if (!allowed) return <Navigate to="/" replace />
  }
  return children
}