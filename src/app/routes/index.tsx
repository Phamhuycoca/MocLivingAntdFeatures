import { useEffect } from 'react'
import { useLocation, useRoutes } from 'react-router-dom'
import { customerRoutes } from './customerRoutes'
import { adminRoutes } from './adminRoutes'
import NotFound from './NotFound'

export default function AppRoutes() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return useRoutes([customerRoutes, adminRoutes, { path: '*', element: <NotFound/> }])
}
