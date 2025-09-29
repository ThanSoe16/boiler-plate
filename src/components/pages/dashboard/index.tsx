'use client'
import React from 'react';
import { Box, Flex, Grid, Text } from '@radix-ui/themes';
import { Users, GalleryVerticalEnd, Music, ListMusic, User } from "lucide-react"
import { Card, CardContent } from '@/components/ui/card';
import FavoriteCard from './components/FavouriteCard';
import UserChart from './components/UserChart';

const dummyCountData = [
  {
    title: 'Total Users',
    count: 100,
    icon: Users
  },
  {
    title: 'Total Artists',
    count: 100,
    icon: User
  },
  {
    title: 'Total Albums',
    count: 100,
    icon: GalleryVerticalEnd
  },
  {
    title: 'Total Songs',
    count: 100,
    icon: Music
  },
  {
    title: 'Total Playlists',
    count: 100,
    icon: ListMusic
  },
]

const mostFollowArtists = [
  {
    name: 'Artist 1',
    followers: 1000,
    url: '/temp/default.jpeg',
  },
  {
    name: 'Artist 2',
    url: '/temp/default.jpeg',
    followers: 800,
  },
  {
    name: 'Artist 3',
    url: '/temp/default.jpeg',
    followers: 600,
  },
]

const mostFavoriteAlbums = [
  {
    name: 'Album 1',
    url: '/temp/default.jpeg',
    listeners: 1000,
  },
  {
    name: 'Album 2',
    url: '/temp/default.jpeg',
    listeners: 800,
  },
  {
    name: 'Album 3',
    url: '/temp/default.jpeg',
    listeners: 600,
  },
]

const mostFavoriteSongs = [
  {
    name: 'Song 1',
    url: '/temp/default.jpeg',
    listeners: 1000,
  },
  {
    name: 'Song 2',
    url: '/temp/default.jpeg',
    listeners: 800,
  },
  {
    name: 'Song 3',
    url: '/temp/default.jpeg',
    listeners: 600,
  },
]

const Dashboard = () => {
  return (
    <Box>
      <Text className='text-lg'>Dashboard</Text>
      <Grid
        columns={{ initial: '1', md: '2', lg: '3' }}
        className='mt-4 gap-4'
      >
        {
          dummyCountData.map((item, index) => (
            <Card key={index}>
              <CardContent>
                <Flex  className='items-center justify-between gap-2'>
                  <Box>
                    <div className='text-2xl font-bold'>{item.count}</div>
                    <div className='text-gray-500'>{item.title}</div>
                  </Box>
                  <item.icon className='w-14 h-14 text-primary' />
                </Flex>
              </CardContent>
            </Card>

          ))
        }
      </Grid>

      <Grid
        columns={{ initial: '1', md: '2', lg: '3' }}
        className='mt-4 gap-4'
      >
        <FavoriteCard 
          title='Most Followed Artists' 
          list={mostFollowArtists.map((item, index) => ({
            count: item.followers,
            name: item.name,
            url: item.url,
          }))} 
        />

        <FavoriteCard 
          title='Most Favorite Albums' 
          list={mostFavoriteAlbums.map((item, index) => ({
            count: item.listeners,
            name: item.name,
            url: item.url,
          }))} 
        />

        <FavoriteCard 
          title='Most Favorite Songs' 
          list={mostFavoriteSongs.map((item, index) => ({
            count: item.listeners,
            name: item.name,
            url: item.url,
          }))} 
        />
      </Grid>

      <Grid
        columns={{ initial: '1', md: '2' }}
        className='mt-4 gap-4'
      >
        <UserChart />
      </Grid>
    </Box>
  )
}

export default Dashboard;