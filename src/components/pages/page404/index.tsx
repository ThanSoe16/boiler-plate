'use client'
import React from 'react';
import { Box } from '@radix-ui/themes';
import GlobalErrors from '@/components/shared/GlobalErrors';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const Page404 = () => {
  const router = useRouter();
  return (
    <Box className='w-full h-[100dvh]'>
      <GlobalErrors 
        iconUrl='/icons/page-404.svg'
        desc="We're sorry to say that the page you're looking for isn't available."
        btn={<Button 
          className='w-[200px] lg: [300px]'
          onClick={() => router.back()}
        >
          <Image 
            src={'/icons/white-back.svg'}
            width={20}
            height={20}
            alt='icon'
          />
          Go Back
        </Button>}
      />
    </Box>
  )
}

export default Page404