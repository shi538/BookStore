import { createContext, useContext, useState, useEffect } from "react";
import { checkLoginStatus } from "../services/authServices";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // 👈 new state

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await checkLoginStatus();
        console.log("✅ checkLoginStatus response:", data);

        if (data.loggedIn) {
          setUser({ userId: data.userId, loggedIn: true });
          console.log("👉 User set in context:", {
            userId: data.userId,
            loggedIn: true,
          });
        } else {
          setUser(null);
        }
      } catch (err) {
        console.error("Error checking login status:", err);
      } finally {
        setLoading(false); // 👈 stop loading
      }
    };

    fetchUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
