'use client'
import React from 'react'
import { Flex, Text } from '@radix-ui/themes'
import Image from 'next/image';
// import { Button } from '@/components/ui/button';

interface GlobalErrorsProps {
  desc: string;
  iconUrl?: string;
  btn?: React.ReactNode;
}

const GlobalErrors:React.FC<GlobalErrorsProps> = ({
  desc,
  iconUrl,
  btn,
}) => {
  return (
    <Flex 
      className='w-full h-full gap-6' 
      direction={'column'} 
      align={'center'} justify={'center'}
    >
      {iconUrl && (
        <Image 
          src={iconUrl}
          width={228}
          height={160}
          alt='icon'
          className='w-[228px] h-[160]'
        />
      )}
      <Text className='text-text-primary text-lg max-w-[80%] text-center'> {desc} </Text>
      {btn && (
        btn
      )}
    </Flex>
  )
}

export default GlobalErrors