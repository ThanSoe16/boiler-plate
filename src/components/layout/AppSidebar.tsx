'use client'
import React from 'react'
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,  SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '../ui/sidebar';
import { ChartPie, Users, GalleryVerticalEnd, Music, ListMusic, BellRing, User, FileStack } from "lucide-react"
import { usePathname } from 'next/navigation';

const mainMenu = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: ChartPie,
  },
  {
    title: "Artists",
    url: "/artists",
    icon: User,
  },
  {
    title: "Albums",
    url: "/albums",
    icon: GalleryVerticalEnd,
  },
  {
    title: "Songs",
    url: "/songs",
    icon: Music,
  },
  {
    title: "Playlists",
    url: "/playlists",
    icon: ListMusic,
  },
]

const secondaryMenu = [
  {
    title: "Notifications",
    url: "/notifications",
    icon: BellRing,
  },
  {
    title: "Users",
    url: "/users",
    icon: Users,
  },
  {
    title: "Versions",
    url: "/versions",
    icon: FileStack,
  },
]

const AppSidebar = () => {
  const pathName = usePathname();


  return (
    //adjust top as header height
    <Sidebar className={`top-[var(--header-height)] mt-[1px]`} variant='sidebar'>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainMenu.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathName === item.url}>
                    <a href={item.url}>
                      <item.icon className='w-4 h-4' />
                      <span className='text-base'>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <div className='w-[calc(100%-24px)] h-[1px] bg-gray-400 mx-auto' />

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {secondaryMenu.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathName === item.url}>
                    <a href={item.url}>
                      <item.icon className='w-4 h-4' />
                      <span className='text-base'>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

      </SidebarContent>
    </Sidebar>
  )
}

export default AppSidebar;