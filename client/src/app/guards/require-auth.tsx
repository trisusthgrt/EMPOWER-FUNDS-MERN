import { Spin } from "antd";
import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { getCurrentUser } from "../../api/auth.api";
import BrandMark from "../../components/common/brand-mark";
import { getApiErrorMessage } from "../../lib/api-error";
import { getToken } from "../../lib/cookies";
import useAuthStore from "../../store/auth.store";

function RequireAuth() {
  const location = useLocation();
  const { currentUser, setCurrentUser } = useAuthStore();
  const [loading, setLoading] = useState(!currentUser);

  useEffect(() => {
    const loadUser = async () => {
      if (!getToken()) {
        setLoading(false);
        return;
      }

      if (currentUser) {
        setLoading(false);
        return;
      }

      try {
        const response = await getCurrentUser();
        setCurrentUser(response.data.user);
      } catch (error) {
        setCurrentUser(null);
        console.error(getApiErrorMessage(error));
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [currentUser, setCurrentUser]);

  if (loading) {
    return (
      <div className="min-h-screen bg-canvas flex flex-col items-center justify-center gap-5 px-4">
        <BrandMark variant="dark" size="lg" />
        <Spin size="default" />
        <p className="text-xs font-medium text-ink-muted tracking-wide">
          Loading your workspace...
        </p>
      </div>
    );
  }

  if (!getToken() || !currentUser) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}

export default RequireAuth;
