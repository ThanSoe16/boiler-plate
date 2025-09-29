import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogTitle
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Flex, Text } from '@radix-ui/themes';
import { useRouter } from 'next/navigation';
import { logout } from '@/utils/auth';


interface ModalProps {
  open: boolean;
  handleClose: () => void;
}

const LogoutDialog: React.FC<ModalProps> = ({
  open,
  handleClose
}) => {
  const router = useRouter();
  return (
    <Dialog open={open}>
      <DialogContent className='max-w-[400px]'>
        <DialogTitle> Logout? </DialogTitle>
        <Text className='text-base'> Are you sure you want to log out from this account? </Text>
        <Flex className="flex flex-row items-center gap-x-4 ml-auto">
          <Button
            variant={"outline"}
            onClick={handleClose}
            className='text-text-secondary text-base justify-self-end p-0 h-5'
          >
            Cancel
          </Button>
          <Button
            variant={"ghost"}
            onClick={() => {
              logout();
              // window.location.reload();
              router.replace('/login');
              handleClose();
            }}
            className='text-error-main text-base justify-self-end p-0 h-5 border-none'
          >
            Log Out
          </Button>
        </Flex>

      </DialogContent>

    </Dialog>
  )
}

export default LogoutDialog