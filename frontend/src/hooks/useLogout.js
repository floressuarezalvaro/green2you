import { useAuthContext } from "./useAuthContext";
import { useInvoicesContext } from "./useInvoicesContext";
import { useClientsContext } from "./useClientsContext";

export const useLogout = () => {
  const { dispatch } = useAuthContext();
  const { dispatch: invoicesDispatch } = useInvoicesContext();
  const { dispatch: clientsDispatch } = useClientsContext();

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
    invoicesDispatch({ type: "SET_INVOICES", payload: null });
    clientsDispatch({ type: "SET_CLIENTS", payload: null });
  };
  return { logout };
};
