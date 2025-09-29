"use client";
import React, { Fragment } from "react";

import { useUserInfo } from "@/features/base/hooks/useUserInfo";
import {
  useGetMeDetail,
  useGetMesDetail,
  useGetUsers,
  useProducts,
} from "@/features/auth/service/queries";
import {
  useDeleteUser,
  useUpdateUser,
} from "@/features/auth/service/mutations";
import { Button } from "@/components/ui/button";
import { Flex } from "@radix-ui/themes";
import { UpdateUserForm } from "@/features/auth/types";
import { usePagination } from "@/features/base/hooks/usePagination";

const Snippets: React.FC = () => {
  const { user } = useUserInfo();
  const { data: userData, isLoading: meLoading } = useGetMeDetail(
    user ? user.id : ""
  );
  const users = useGetMesDetail(["1", "2"]);
  const updateUser = useUpdateUser();
  const deleteUser = useDeleteUser();

  const { page } = usePagination();
  const {
    data: usersData,
    isPending,
    error,
    isError,
    isPlaceholderData,
    isFetching,
  } = useGetUsers(page);
  const productsQuery = useProducts();

  const handleUpdateUser = (id: string, data: UpdateUserForm | undefined) => {
    if (data) updateUser.mutate({ id, data });
  };

  const handleDeleteUser = async (id: string) => {
    await deleteUser.mutateAsync(id);
  };

  return (
    <div>
      {userData?.body?.data.token}
      {users.map((item, index) => {
        return (
          <Flex key={index}>
            <div>{item.data?.body?.data.token}</div>
            <Button onClick={() => handleDeleteUser(item.data?.body?.data.id!)}>
              Delete
            </Button>
          </Flex>
        );
      })}
      {isPending ? (
        <div>Loading...</div>
      ) : isError ? (
        <div>{error.message}</div>
      ) : (
        <div>
          {usersData?.body?.data.map((item, index) => {
            return (
              <Flex key={index}>
                <div>{item.token}</div>
              </Flex>
            );
          })}
          <Button disabled={isPlaceholderData}>Next Page</Button>
        </div>
      )}
      {productsQuery.data?.pages.map((group, index) => {
        return (
          <Fragment key={index}>
            {group.body?.data.map((item, index) => (
              <Fragment key={index}>
                <Button key={index}>{item.id}</Button>
              </Fragment>
            ))}
          </Fragment>
        );
      })}
      <Button
        onClick={() => productsQuery.fetchNextPage()}
        disabled={
          !productsQuery.hasNextPage || productsQuery.isFetchingNextPage
        }
      >
        {productsQuery.isFetchingNextPage
          ? "Loading more..."
          : productsQuery.hasNextPage
          ? "Load More"
          : "Nothing more to load"}
      </Button>
    </div>
  );
};

export default Snippets;
