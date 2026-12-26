import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuthStore from "../../store/auth.store";

function RequireAdmin() {
  const location = useLocation();
  const currentUser = useAuthStore((state) => state.currentUser);

  if (!currentUser?.isAdmin) {
    return <Navigate to="/" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}

export default RequireAdmin;
