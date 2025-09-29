'use client'
import React from 'react';
import { Box } from '@radix-ui/themes';
import GlobalErrors from '@/components/shared/GlobalErrors';
import { Button } from '@/components/ui/button';

const NoInternet = () => {
  return (
    <Box className='w-full h-[100dvh]'>
      <GlobalErrors
        desc="It seems you don't have internet access at the moment."
        btn={
          <Button
            className='w-[200px] lg: [300px]'
            onClick={() => window.location.reload()}
          >
            Refresh
          </Button>
        }
      />
    </Box>
  )
}

export default NoInternet