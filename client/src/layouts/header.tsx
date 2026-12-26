import { Button, Dropdown, MenuProps, message } from "antd";
import { CircleUserRound } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { clearToken } from "../lib/cookies";
import useAuthStore from "../store/auth.store";

function Header() {
  const currentUser = useAuthStore((state) => state.currentUser);
  const setCurrentUser = useAuthStore((state) => state.setCurrentUser);
  const navigate = useNavigate();

  const onLogout = () => {
    clearToken();
    setCurrentUser(null);
    message.success("Logged out successfully");
    navigate("/login");
  };

  const userMenuItems: MenuProps["items"] = [
    { key: "1", label: <Link to="/user/profile">Profile</Link> },
    { key: "2", label: <Link to="/user/donations">Donations</Link> },
    { key: "3", label: <Link to="/user/reports">Reports</Link> },
    { key: "4", label: "Logout", onClick: onLogout },
  ];

  const adminMenuItems: MenuProps["items"] = [
    { key: "1", label: <Link to="/admin/donations">Donations</Link> },
    { key: "2", label: <Link to="/admin/campaigns">Campaigns</Link> },
    { key: "3", label: <Link to="/admin/users">Users</Link> },
    { key: "4", label: <Link to="/admin/reports">Reports</Link> },
    { key: "5", label: "Logout", onClick: onLogout },
  ];

  return (
    <div className="bg-primary flex justify-between items-center p-5">
      <h1
        className="text-2xl font-bold text-white cursor-pointer"
        onClick={() => navigate("/")}
      >
        EMPOWERFUNDS
      </h1>

      <Dropdown
        menu={{ items: currentUser?.isAdmin ? adminMenuItems : userMenuItems }}
        placement="bottom"
      >
        <Button size="middle" icon={<CircleUserRound size={16} />}>
          {currentUser?.name}
        </Button>
      </Dropdown>
    </div>
  );
}

export default Header;
