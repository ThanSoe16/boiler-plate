'use client';
import { ChevronDown } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Flex } from '@radix-ui/themes';
import { getUserInfo } from '@/utils/auth';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import LogoutDialog from '../shared/LogoutDialog';

const AvatarActions = () => {
  const [user, setUser] = useState<any>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const userInfo = getUserInfo();
    if (userInfo) {
      setUser(userInfo);
    }
  }, []);
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Flex
            className="h-[32px] bg-gray-200 rounded-full px-1 space-x-1 cursor-pointer"
            justify="center"
            align="center"
          >
            <Avatar className="w-[24px] h-[24px]">
              <AvatarImage
                src={user?.agentLogo ?? 'https://github.com/shadcn.png'}
                alt="profile avatar"
              />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <ChevronDown className="w-3 h-3" />
          </Flex>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="text-xs">
          <Link href={`/profile`}>
            <DropdownMenuItem className="text-sm">
              <span>View Profile</span>
            </DropdownMenuItem>
          </Link>

          <DropdownMenuItem
            className="text-sm"
            onClick={() => {
              setOpen(true);
            }}
          >
            <span>Log Out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <LogoutDialog
        open={open}
        handleClose={() => {
          setOpen(false);
        }}
      />
    </>
  );
};

export default AvatarActions;