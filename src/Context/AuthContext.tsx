// AuthContext.tsx
import React, { createContext, ReactNode, useState } from "react";
import axios from 'axios';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from '../Components/Navigation';
type LoginProps = NativeStackScreenProps<RootStackParamList, 'Login'>;
import { useNavigation } from '@react-navigation/native';
import { postAPI } from "./CallApi";
export type AuthContextType = {
  login: (url: string, data: object) => Promise<void>;
  isLoading: boolean;
  userInfo: {
    Status: number;
    Message: string;
    Data: {
      COMPANY_CODE: number;
      LOGIN_ID: number;
      USERNAME: string;
      PASSWORD: string;
      NAME: string;
      USER_LOGIN_TYPE: string;
    }[];
  };
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType>({
  login: async () => {

    // Default implementation or leave it empty
  },
  isLoading: false,
  userInfo: {
    Status: 0,
    Message: "",
    Data: [],
  },
  logout: async () => {

  }
});

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [userInfo, setUserInfo] = useState({
    Status: 0,
    Message: "",
    Data: [],
  });
  const login = async (url: string, data: object) => {
    setIsLoading(true);
    try {
      const response = await postAPI(url, data);
      const userInfo = response
      //console.log(response.Data);
      setUserInfo(userInfo);
      //const userData = response.data; // Assuming data is an array
      //await AsyncStorage.setItem('userData', JSON.stringify(userInfo.data[0]));
      setIsLoading(false);
      return response.Data;
    } catch (error) {
      setIsLoading(false);
      throw error;
    }
  };
  const logout = async () => {
    setUserInfo({
      Status: 0,
      Message: "",
      Data: [],
    })
  }

  return (
    <AuthContext.Provider value={{
      login,
      isLoading,
      userInfo,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;



