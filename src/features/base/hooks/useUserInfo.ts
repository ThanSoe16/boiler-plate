"use client";
import { useEffect, useState } from "react";
import { UserData } from "../types/user-info.types";
import { useLocalStore } from "./useLocalStore";

export const useUserInfo = () => {
  const userInitial = {
    id: "",
    full_name: "",
    username: "",
    temporary_token: "",
    created_at: "",
    updated_at: "",
  };

  const [user, setUser] = useState<UserData | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const { getItem, setItem, removeItem } = useLocalStore();

  useEffect(() => {
    const storedUser = getItem("user");
    const storedToken = getItem("token");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  const storeUserInfo = (data: any) => {
    setItem("user", JSON.stringify(data));
    setUser(data);
  };

  const storeToken = (token: string) => {
    setItem("token", token);
    setToken(token);
  };

  const removeAllData = () => {
    removeItem("user");
    removeItem("token");
    setUser(userInitial);
    setToken(null);
  };

  return { user, storeUserInfo, token, storeToken, removeAllData };
};
