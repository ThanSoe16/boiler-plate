"use client";
import React from "react";
import { redirect } from "next/navigation";
import { Flex } from "@radix-ui/themes";
import { Loading } from "@/components/shared/loading";
import { Image } from "@/components/ui/image";
import { useGetMe } from "@/features/auth/service/queries";

const Splash: React.FC = () => {
  const { isSuccess, isError } = useGetMe();

  if (isSuccess) {
    redirect("/snippets");
  }

  if (isError) {
    redirect("/snippets");
  }

  return (
    <Flex
      direction="column"
      className="h-screen"
      justify="center"
      align="center"
    >
      <Image
        src={"/images/primary-logo.png"}
        width={300}
        height={200}
        alt="Logo Picture"
        className="w-[500px] h-[250px]"
      />
      <Loading />
    </Flex>
  );
};

export default Splash;
