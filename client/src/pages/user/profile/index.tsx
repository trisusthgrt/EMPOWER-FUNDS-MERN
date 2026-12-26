import { Button, Input, message } from "antd";
import {
  Calendar,
  Fingerprint,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import React, { useState } from "react";
import { changePassword } from "../../../api/auth.api";
import PageTitle from "../../../components/common/page-title";
import { getApiErrorMessage } from "../../../lib/api-error";
import { formatDateTime, getInitials } from "../../../lib/format";
import useAuthStore from "../../../store/auth.store";

function DetailItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-xl bg-canvas/70 border border-line/70">
      <div className="w-9 h-9 rounded-lg bg-surface border border-line text-primary flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="ef-section-label">{label}</p>
        <p className="text-sm font-semibold text-ink mt-0.5 break-all">{value || "—"}</p>
      </div>
    </div>
  );
}

function ProfilePage() {
  const currentUser = useAuthStore((state) => state.currentUser);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const onUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldPassword || !newPassword) {
      message.warning("Please fill in both password fields");
      return;
    }
    if (newPassword.length < 6) {
      message.warning("New password should be at least 6 characters");
      return;
    }

    try {
      setLoading(true);
      await changePassword({
        currentPassword: oldPassword,
        newPassword,
      });
      message.success("Password updated successfully");
      setOldPassword("");
      setNewPassword("");
    } catch (error) {
      message.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <PageTitle
        eyebrow="Account Settings"
        title="Profile"
        subtitle="Manage your account details and keep your login credentials secure."
      />

      {/* Profile Hero */}
      <div className="ef-card overflow-hidden">
        <div className="h-24 sm:h-28 bg-primary relative overflow-hidden">
          <div className="ef-grid-pattern absolute inset-0 opacity-50" />
          <div
            className="absolute -top-12 -right-12 w-56 h-56 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(212, 101, 62, 0.38) 0%, rgba(212, 101, 62, 0) 70%)",
            }}
          />
        </div>
        <div className="px-5 sm:px-7 pb-6 -mt-10 sm:-mt-12 relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-surface p-1 shadow-card border border-line shrink-0">
              <div className="w-full h-full rounded-xl bg-primary text-white font-display text-2xl sm:text-3xl font-semibold flex items-center justify-center">
                {getInitials(currentUser?.name)}
              </div>
            </div>
            <div className="pb-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="font-display text-2xl font-semibold text-ink">
                  {currentUser?.name}
                </h2>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
                    currentUser?.isAdmin
                      ? "bg-primary-soft text-primary border-primary/15"
                      : "bg-accent-soft text-accent border-accent/20"
                  }`}
                >
                  <ShieldCheck size={11} />
                  {currentUser?.isAdmin ? "Admin" : "Supporter"}
                </span>
              </div>
              <p className="text-sm text-ink-secondary mt-0.5 truncate">
                {currentUser?.email}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Account Details */}
        <section className="lg:col-span-7 ef-card p-5 sm:p-6">
          <h3 className="font-display text-lg font-semibold text-ink mb-4">
            Account Details
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <DetailItem
              icon={<UserRound size={16} />}
              label="Full Name"
              value={currentUser?.name || ""}
            />
            <DetailItem
              icon={<Mail size={16} />}
              label="Email Address"
              value={currentUser?.email || ""}
            />
            <DetailItem
              icon={<ShieldCheck size={16} />}
              label="Account Role"
              value={currentUser?.isAdmin ? "Administrator" : "Supporter"}
            />
            <DetailItem
              icon={<Fingerprint size={16} />}
              label="Account ID"
              value={currentUser?._id || ""}
            />
            <DetailItem
              icon={<Calendar size={16} />}
              label="Member Since"
              value={formatDateTime(currentUser?.createdAt)}
            />
            <DetailItem
              icon={<Calendar size={16} />}
              label="Last Updated"
              value={formatDateTime(currentUser?.updatedAt)}
            />
          </div>
        </section>

        {/* Security / Change Password */}
        <section className="lg:col-span-5 ef-card p-5 sm:p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
              <KeyRound size={18} />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-ink leading-tight">
                Change Password
              </h3>
              <p className="text-xs text-ink-muted mt-0.5">
                Use a strong password you don’t use elsewhere
              </p>
            </div>
          </div>

          <form onSubmit={onUpdatePassword} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-ink-secondary">
                Current password
              </label>
              <Input.Password
                prefix={<Lock size={15} className="text-ink-muted mr-1" />}
                placeholder="Enter current password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-ink-secondary">
                New password
              </label>
              <Input.Password
                prefix={<Lock size={15} className="text-ink-muted mr-1" />}
                placeholder="Enter new password (min. 6 chars)"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                autoComplete="new-password"
              />
            </div>

            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              className="mt-2"
            >
              Update Password
            </Button>
          </form>
        </section>
      </div>
    </div>
  );
}

export default ProfilePage;
