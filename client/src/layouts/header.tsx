import { Drawer, Dropdown, MenuProps, message } from "antd";
import {
  BarChart3,
  ChevronDown,
  Compass,
  FolderKanban,
  HandCoins,
  LogOut,
  Menu,
  ShieldCheck,
  UserRound,
  Users,
  X,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import BrandMark from "../components/common/brand-mark";
import { clearToken } from "../lib/cookies";
import { getInitials } from "../lib/format";
import useAuthStore from "../store/auth.store";

interface NavItem {
  label: string;
  to: string;
  icon: React.ReactNode;
}

function Header() {
  const currentUser = useAuthStore((state) => state.currentUser);
  const setCurrentUser = useAuthStore((state) => state.setCurrentUser);
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onLogout = () => {
    setDrawerOpen(false);
    clearToken();
    setCurrentUser(null);
    message.success("Logged out successfully");
    navigate("/login");
  };

  const navItems: NavItem[] = currentUser?.isAdmin
    ? [
        { label: "Discover", to: "/", icon: <Compass size={16} /> },
        { label: "Campaigns", to: "/admin/campaigns", icon: <FolderKanban size={16} /> },
        { label: "Donations", to: "/admin/donations", icon: <HandCoins size={16} /> },
        { label: "Users", to: "/admin/users", icon: <Users size={16} /> },
        { label: "Reports", to: "/admin/reports", icon: <BarChart3 size={16} /> },
      ]
    : [
        { label: "Discover", to: "/", icon: <Compass size={16} /> },
        { label: "My Donations", to: "/user/donations", icon: <HandCoins size={16} /> },
        { label: "Reports", to: "/user/reports", icon: <BarChart3 size={16} /> },
        { label: "Profile", to: "/user/profile", icon: <UserRound size={16} /> },
      ];

  const isActive = (to: string) => {
    if (to === "/") {
      return location.pathname === "/" || location.pathname.startsWith("/campaign/");
    }
    return location.pathname.startsWith(to);
  };

  const dropdownItems: MenuProps["items"] = [
    {
      key: "header",
      disabled: true,
      label: (
        <div className="py-1 cursor-default">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-ink text-sm">{currentUser?.name}</span>
            {currentUser?.isAdmin && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-primary-soft text-primary">
                <ShieldCheck size={10} />
                Admin
              </span>
            )}
          </div>
          <p className="text-xs text-ink-muted truncate max-w-[200px] mt-0.5">
            {currentUser?.email}
          </p>
        </div>
      ),
    },
    { type: "divider" },
    ...(currentUser?.isAdmin
      ? [
          {
            key: "profile",
            icon: <UserRound size={15} className="text-ink-secondary" />,
            label: <Link to="/user/profile">Profile Settings</Link>,
          },
          {
            key: "admin-campaigns",
            icon: <FolderKanban size={15} className="text-ink-secondary" />,
            label: <Link to="/admin/campaigns">Manage Campaigns</Link>,
          },
          {
            key: "admin-donations",
            icon: <HandCoins size={15} className="text-ink-secondary" />,
            label: <Link to="/admin/donations">All Donations</Link>,
          },
          {
            key: "admin-users",
            icon: <Users size={15} className="text-ink-secondary" />,
            label: <Link to="/admin/users">Users Directory</Link>,
          },
          {
            key: "admin-reports",
            icon: <BarChart3 size={15} className="text-ink-secondary" />,
            label: <Link to="/admin/reports">Analytics & Reports</Link>,
          },
        ]
      : [
          {
            key: "profile",
            icon: <UserRound size={15} className="text-ink-secondary" />,
            label: <Link to="/user/profile">Profile Settings</Link>,
          },
          {
            key: "donations",
            icon: <HandCoins size={15} className="text-ink-secondary" />,
            label: <Link to="/user/donations">My Donations</Link>,
          },
          {
            key: "reports",
            icon: <BarChart3 size={15} className="text-ink-secondary" />,
            label: <Link to="/user/reports">Impact Reports</Link>,
          },
        ]),
    { type: "divider" },
    {
      key: "logout",
      danger: true,
      icon: <LogOut size={15} />,
      label: "Sign out",
      onClick: onLogout,
    },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full backdrop-blur-md border-b transition-all duration-300 ${
          scrolled
            ? "bg-surface/95 border-line shadow-[0_6px_24px_rgba(15,61,62,0.06)]"
            : "bg-surface/85 border-line/70"
        }`}
      >
        <div className="ef-page-container h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link to="/" className="shrink-0 focus:outline-none group">
            <BrandMark variant="dark" size="md" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-canvas/80 border border-line/70 rounded-full p-1">
            {navItems.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                    active
                      ? "bg-primary text-white shadow-sm"
                      : "text-ink-secondary hover:text-ink hover:bg-surface"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">
              <Dropdown
                menu={{ items: dropdownItems }}
                placement="bottomRight"
                trigger={["click"]}
              >
                <button
                  type="button"
                  className="inline-flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-full border border-line bg-surface hover:border-primary/30 hover:bg-canvas/60 transition-all duration-200 cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {getInitials(currentUser?.name)}
                  </span>
                  <span className="hidden md:flex flex-col items-start leading-tight max-w-[130px]">
                    <span className="text-xs font-bold text-ink truncate w-full">
                      {currentUser?.name}
                    </span>
                    <span className="text-[11px] font-medium text-ink-muted">
                      {currentUser?.isAdmin ? "Administrator" : "Supporter"}
                    </span>
                  </span>
                  <ChevronDown size={15} className="text-ink-muted shrink-0" />
                </button>
              </Dropdown>
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-line bg-surface text-ink hover:border-primary/30 hover:bg-canvas transition-colors"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        placement="right"
        width={300}
        closeIcon={null}
        styles={{ body: { padding: 0, display: "flex", flexDirection: "column" } }}
      >
        <div className="flex items-center justify-between px-5 h-16 border-b border-line bg-surface">
          <BrandMark variant="dark" size="sm" />
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setDrawerOpen(false)}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-ink-secondary hover:bg-canvas transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* User Summary */}
        <div className="px-5 py-4 border-b border-line bg-surface/60">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center shrink-0">
              {getInitials(currentUser?.name)}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-ink truncate">{currentUser?.name}</p>
              <p className="text-xs text-ink-muted truncate">{currentUser?.email}</p>
              {currentUser?.isAdmin && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 mt-1 rounded-full bg-primary-soft text-primary">
                  <ShieldCheck size={10} />
                  Admin Account
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Drawer Nav Links */}
        <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-1">
          <p className="ef-section-label px-3 pt-2 pb-1.5">Navigation</p>
          {navItems.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setDrawerOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  active
                    ? "bg-primary text-white"
                    : "text-ink-secondary hover:bg-surface hover:text-ink"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            );
          })}

          {currentUser?.isAdmin && (
            <>
              <p className="ef-section-label px-3 pt-4 pb-1.5">Account</p>
              <Link
                to="/user/profile"
                onClick={() => setDrawerOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isActive("/user/profile")
                    ? "bg-primary text-white"
                    : "text-ink-secondary hover:bg-surface hover:text-ink"
                }`}
              >
                <UserRound size={16} />
                <span>Profile Settings</span>
              </Link>
            </>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-line bg-surface">
          <button
            type="button"
            onClick={onLogout}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-red-200 bg-red-50 text-red-700 text-sm font-semibold hover:bg-red-100 transition-colors"
          >
            <LogOut size={16} />
            <span>Sign out</span>
          </button>
        </div>
      </Drawer>
    </>
  );
}

export default Header;
