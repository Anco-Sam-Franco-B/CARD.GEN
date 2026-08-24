import { createContext, useContext, useEffect, useState } from "react";
import axios from "../api/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(
    localStorage.getItem("accessToken")
  );
  const [loading, setLoading] = useState(true);

  const login = async (email, password) => {
    try {
      const response = await axios.post("/auth/login", {
        email,
        password,
      });

      const { accessToken, user } = response.data;

      localStorage.setItem("accessToken", accessToken);

      setAccessToken(accessToken);
      setUser(user);

      return {
        success: true,
      };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Login failed",
      };
    }
  };

  const logout = async () => {
    try {
      await axios.post("/auth/logout");

      localStorage.removeItem("accessToken");

      setAccessToken(null);
      setUser(null);
    } catch (error) {
      console.error(error);
    }
  };

  const refreshAccessToken = async () => {
    try {
      const response = await axios.post(
        "/auth/refresh",
        {},
        {
          withCredentials: true,
        }
      );

      const newToken = response.data.accessToken;

      localStorage.setItem(
        "accessToken",
        newToken
      );

      setAccessToken(newToken);

      return newToken;
    } catch (error) {
      logout();
      return null;
    }
  };

  const getProfile = async () => {
    try {
      const response = await axios.get("/auth/profile", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem(
            "accessToken"
          )}`,
        },
      });

      setUser(response.data.user);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (accessToken) {
      getProfile();
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        loading,
        login,
        logout,
        refreshAccessToken,
        isAuthenticated: !!accessToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
