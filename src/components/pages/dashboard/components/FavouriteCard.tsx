'use client'
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Box, Flex } from '@radix-ui/themes';
import { Eye } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

interface FavoriteCardProps {
  title: string;
  list: {
    count: number | string;
    name: string;
    url: string;
  }[]
}

const FavoriteCard:React.FC<FavoriteCardProps> = ({title, list}) => {
  return (
    <Card >
      <CardHeader className=''>
        {title}
      </CardHeader>
      <CardContent className='!pt-0'>
        {list.map((item, index) => ( 
          <Flex key={index} className={cn('items-center justify-start gap-2 py-4 border-b',
            index === 0 && 'pt-0',
            index === list.length - 1 && 'border-none pb-0'
          )}>
            <Image 
              src={item.url}
              width={500}
              height={500}
              alt={item.name}
              className='w-[50px] h-[50px] object-cover rounded-full'
            />
            <Box>
              <div className='text-base font-bold'>{item.name}</div>
              <div className='text-gray-500 flex justify-start items-center gap-1 text-sm'>
                <Eye className='w-5 h-5 stroke-[2px] fill-gray-500 text-white' />
                {item.count}
              </div>
            </Box>
          </Flex>
        ))}
      </CardContent>
    </Card>
  )
}

export default FavoriteCard