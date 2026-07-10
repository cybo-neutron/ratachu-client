import * as React from 'react'
import { Outlet, createRootRoute } from '@tanstack/react-router'
import { useAuthStore } from '@/hooks/useAuthStore'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  const checkAuth = useAuthStore((state) => state.checkAuth)

  React.useEffect(() => {
    checkAuth()
  }, [checkAuth])

  return (
    <React.Fragment>
      <Outlet />
    </React.Fragment>
  )
}
