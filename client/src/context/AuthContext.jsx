import Serverurl from "@/api/Serverurl";
import { createContext, useState, useEffect } from "react";
import { toast } from "sonner";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || null);
  const [allroomDetails, setRoomDetails] = useState([]);
  const [allUser, setAlluser] = useState([])


  // fetch roomDetails here
  const fetchRoomDetails = async () => {
    try {
      const response = await Serverurl.get("/api/ff/admin/getallroom", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      const data = await response.data.roomDetails
      setRoomDetails(data)
    } catch (error) {
      console.log("fetch roomdetails", error)
    }
  }

  useEffect(() => {
    fetchRoomDetails()
  }, [])


  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }

    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [token, user]);

  // login
  const login = (jwtToken, userData) => {
    setToken(jwtToken);
    setUser(userData);
    console.log(jwtToken, userData)
  };

  // logout
  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    toast("Log out successfully")
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout, allUser, setAlluser, allroomDetails, setRoomDetails, fetchRoomDetails }}>
      {children}
    </AuthContext.Provider>
  );
};
