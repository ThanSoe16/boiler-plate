'use client'
import React from 'react';
import { Box, Flex, Text } from '@radix-ui/themes';
import Image from 'next/image';
import Link from 'next/link';
import AvatarActions from './AvatarActions';
import { SidebarTrigger } from '../ui/sidebar';

const Header = () => {
  return (
    <Box className="border-b border-b-gray-300 w-full bg-white">
      <Flex align="center" justify="between" className="w-full p-3 border-b">
        <Link href="/dashboard" className="flex items-center">
          <Image src="/icons/logo.svg" alt="primary logo" width={60} height={28} className='w-[60px] h-8 object-cover' />
          {/* <Text className="text-text-primary text-lg font-bold"> DJ Min Min </Text> */}
        </Link>

        <Flex className='gap-x-2 justify-center items-center'>
          <AvatarActions />
          <SidebarTrigger />

        </Flex>

      </Flex>
    </Box>
  )
}

export default Header