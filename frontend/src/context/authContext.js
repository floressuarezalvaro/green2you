import { createContext, useReducer, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const authReducer = (state, action) => {
  switch (action.type) {
    case "LOGIN":
      return {
        user: action.payload,
        loading: false,
      };
    case "LOGOUT": {
      return { user: null, loading: false };
    }
    case "SET_LOADING_COMPLETE":
      return { ...state, loading: false };
    default:
      return state;
  }
};

export const AuthContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    loading: true,
  });

  const navigate = useNavigate();

  useEffect(() => {
    // Builds before cookie auth kept the session token in localStorage; remove any leftover copy
    localStorage.removeItem("user");

    const checkAuth = async () => {
      try {
        const response = await fetch("/api/users/me", {
          credentials: "include",
        });

        if (response.ok) {
          const user = await response.json();
          dispatch({ type: "LOGIN", payload: user });
        } else {
          dispatch({ type: "LOGOUT" });
        }
      } catch {
        dispatch({ type: "LOGOUT" });
      } finally {
        dispatch({ type: "SET_LOADING_COMPLETE" });
      }
    };

    checkAuth();
  }, []);

  const logout = async () => {
    try {
      await fetch("/api/users/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch (error) {
      console.error("Logout error:", error);
    }
    dispatch({ type: "LOGOUT" });
    navigate("/login");
  };

  if (state.loading) {
    return <div>Loading...</div>;
  }
  return (
    <AuthContext.Provider value={{ ...state, dispatch, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
