"use client";
import React from "react";
import { Flex } from "@radix-ui/themes";
import { Image } from "../../ui/image";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { zodResolver } from "@hookform/resolvers/zod";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { LoginForm, loginSchema } from "@/features/auth/types";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { useLogin } from "@/features/auth/service/mutations";

const Login = () => {
  const router = useRouter();
  const login = useLogin();

  const form = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const submit = async (data: LoginForm) => {
    login.mutate(data);
  };

  return (
    <Flex
      align="center"
      justify="center"
      className="relative w-screen h-screen"
      style={{
        backgroundImage: "url('/images/login-banner.png')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Flex direction="column" className="items-center justify-center z-10">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(submit)}>
            <div className="min-w-[360px] max-w-[450px] rounded-xl space-y-4">
              <Flex justify="center" align="center">
                <Image
                  src="/images/white-logo.png"
                  alt="Logo"
                  width={180}
                  height={180}
                  className="rounded-xl"
                />
              </Flex>
              <Flex direction="column" className="space-y-2">
                <FormField
                  control={form.control}
                  name="loginId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white font-light">
                        Login ID
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          className="bg-white rounded-lg"
                          placeholder="Enter login ID"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white font-light">
                        Password
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          className="bg-white rounded-lg"
                          placeholder="Enter password"
                          type="password"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </Flex>
              <Button
                className="bg-gradient-to-b from-surface-gradient1 to-surface-gradient2 border border-white rounded-lg text-sm "
                size="lg"
                disabled={login.isPending}
              >
                Login
              </Button>
            </div>
          </form>
        </Form>
      </Flex>
    </Flex>
  );
};

export default Login;
