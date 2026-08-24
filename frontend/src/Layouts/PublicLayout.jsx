import React from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from '../components/NavBar'
import CookieConsent from '../components/CookieConsent'

function PublicLayout() {
  return (
    <div className="grid-background min-h-screen bg-slate-950">
    <NavBar />
    <Outlet />
    <CookieConsent/>
    </div>
  )
}

export default PublicLayout