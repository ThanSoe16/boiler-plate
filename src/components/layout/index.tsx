'use client'
import React, { PropsWithChildren } from 'react'
import { Box } from '@radix-ui/themes'
import Header from './Header'
import { SidebarProvider } from '../ui/sidebar'
import AppSidebar from './AppSidebar'
import useNetworkStatus from '@/hooks/useNetworkStatus'
import NoInternet from '../pages/no-internet'

const PageLayout: React.FC<PropsWithChildren> = ({ children }) => {
  const isOnline = useNetworkStatus();

  if(!isOnline){
    return <NoInternet />
  }
  return (
    <SidebarProvider className='h-[100dvh]'>
      <Box className="w-full h-[100dvh] ">
        <Header />
        <Box className="h-[calc(100dvh-var(--header-height))] flex">
          <AppSidebar />
          <main className="flex-1 p-4 h-full overflow-auto">
              {children}
          </main>
        </Box>
      </Box>
    </SidebarProvider>
  )
}

export default PageLayout