import { Navigate, Outlet } from "react-router-dom";
import { getToken } from "../lib/cookies";

function PublicLayout() {
  if (getToken()) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default PublicLayout;
