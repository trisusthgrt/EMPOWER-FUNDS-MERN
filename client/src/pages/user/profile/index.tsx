import { Button, Input, message } from "antd";
import dayjs from "dayjs";
import { useState } from "react";
import { changePassword } from "../../../api/auth.api";
import PageTitle from "../../../components/common/page-title";
import { getApiErrorMessage } from "../../../lib/api-error";
import useAuthStore from "../../../store/auth.store";

function ProfilePage() {
  const currentUser = useAuthStore((state) => state.currentUser);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const getUserProperty = (key: string, value: string) => {
    return (
      <div className="flex flex-col">
        <span className="text-sm text-gray-500">{key}</span>
        <span className="font-semibold text-sm">{value}</span>
      </div>
    );
  };

  const onUpdatePassword = async () => {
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
    <div>
      <PageTitle title="Profile" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-7">
        {getUserProperty("ID", currentUser?._id || "")}
        {getUserProperty("Name", currentUser?.name || "")}
        {getUserProperty("Email", currentUser?.email || "")}
        {getUserProperty("Role", currentUser?.isAdmin ? "Admin" : "User")}
        {getUserProperty(
          "Created At",
          dayjs(currentUser?.createdAt).format("MMM DD YYYY , hh:mm A")
        )}
        {getUserProperty(
          "Updated At",
          dayjs(currentUser?.updatedAt).format("MMM DD YYYY , hh:mm A")
        )}
      </div>

      <div className="mt-7 border border-primary p-5">
        <h1 className="text-lg font-bold text-primary">Change Password</h1>
        <div className="flex gap-5">
          <div className="flex flex-col mt-5">
            <Input
              type="password"
              placeholder="Old Password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
            />
          </div>
          <div className="flex flex-col mt-5">
            <Input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>
        </div>
        <div className="flex justify-end mt-5">
          <Button type="primary" loading={loading} onClick={onUpdatePassword}>
            Update Password
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
