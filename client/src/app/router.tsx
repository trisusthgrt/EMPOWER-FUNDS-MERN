import { BrowserRouter, Route, Routes } from "react-router-dom";
import PrivateLayout from "../layouts/private-layout";
import PublicLayout from "../layouts/public-layout";
import LoginPage from "../pages/auth/login";
import RegisterPage from "../pages/auth/register";
import CampaignsPage from "../pages/admin/campaigns";
import CampaignForm from "../pages/admin/campaigns/campaign-form";
import AdminDonationsPage from "../pages/admin/donations";
import AdminReportsPage from "../pages/admin/reports";
import UsersList from "../pages/admin/users";
import CampaignInfoPage from "../pages/campaigns/campaign-info";
import Homepage from "../pages/campaigns/home";
import NotFoundPage from "../pages/not-found";
import DonationsPage from "../pages/user/donations";
import ProfilePage from "../pages/user/profile";
import ReportsPage from "../pages/user/reports";
import RequireAdmin from "./guards/require-admin";
import RequireAuth from "./guards/require-auth";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        <Route element={<RequireAuth />}>
          <Route element={<PrivateLayout />}>
            <Route path="/" element={<Homepage />} />
            <Route path="/campaign/:id" element={<CampaignInfoPage />} />
            <Route path="/user/donations" element={<DonationsPage />} />
            <Route path="/user/profile" element={<ProfilePage />} />
            <Route path="/user/reports" element={<ReportsPage />} />

            <Route element={<RequireAdmin />}>
              <Route path="/admin/campaigns" element={<CampaignsPage />} />
              <Route path="/admin/campaigns/create" element={<CampaignForm />} />
              <Route path="/admin/campaigns/edit/:id" element={<CampaignForm />} />
              <Route path="/admin/donations" element={<AdminDonationsPage />} />
              <Route path="/admin/reports" element={<AdminReportsPage />} />
              <Route path="/admin/users" element={<UsersList />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
