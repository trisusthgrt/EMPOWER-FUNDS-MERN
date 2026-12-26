import { Input, message, Table, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import { CheckCircle2, Search, ShieldCheck, Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getAllUsers } from "../../../api/auth.api";
import PageTitle from "../../../components/common/page-title";
import AnimatedNumber from "../../../components/common/animated-number";
import { getApiErrorMessage } from "../../../lib/api-error";
import { formatDateTime, getInitials } from "../../../lib/format";
import { UserType } from "../../../types";

function UsersList() {
  const [users, setUsers] = useState<UserType[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const getData = async () => {
    try {
      setLoading(true);
      const response = await getAllUsers();
      setUsers(response.data.users);
    } catch (error) {
      message.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.name?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q) ||
        u._id?.toLowerCase().includes(q)
    );
  }, [users, searchQuery]);

  const activeCount = useMemo(() => users.filter((u) => u.isActive).length, [users]);
  const adminCount = useMemo(() => users.filter((u) => u.isAdmin).length, [users]);

  const columns: ColumnsType<UserType> = [
    {
      title: "Member",
      dataIndex: "name",
      key: "name",
      render: (_text, record) => (
        <div className="flex items-center gap-3 min-w-[200px]">
          <span className="w-9 h-9 rounded-full bg-primary-soft text-primary text-xs font-bold flex items-center justify-center shrink-0">
            {getInitials(record.name)}
          </span>
          <div className="min-w-0">
            <p className="font-semibold text-ink truncate">{record.name}</p>
            <p className="text-xs text-ink-muted truncate">{record.email}</p>
          </div>
        </div>
      ),
    },
    {
      title: "User ID",
      dataIndex: "_id",
      key: "_id",
      render: (id: string) => (
        <Typography.Text
          copyable={{ text: id }}
          className="!text-xs !text-ink-secondary font-mono"
        >
          {id ? `${id.slice(0, 12)}...` : "—"}
        </Typography.Text>
      ),
    },
    {
      title: "Role",
      dataIndex: "isAdmin",
      key: "isAdmin",
      render: (isAdmin: boolean) => (
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border whitespace-nowrap ${
            isAdmin
              ? "bg-primary-soft text-primary border-primary/15"
              : "bg-canvas text-ink-secondary border-line"
          }`}
        >
          {isAdmin && <ShieldCheck size={12} />}
          {isAdmin ? "Admin" : "Supporter"}
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "isActive",
      key: "isActive",
      render: (isActive: boolean) => (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border whitespace-nowrap ${
            isActive
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : "bg-gray-100 text-ink-secondary border-line"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isActive ? "bg-emerald-600" : "bg-ink-muted"
            }`}
          />
          {isActive ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      title: "Joined",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (createdAt: string) => (
        <span className="text-xs text-ink-secondary whitespace-nowrap">
          {formatDateTime(createdAt)}
        </span>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageTitle
        eyebrow="Admin Workspace"
        title="Users Directory"
        subtitle="View registered supporters, administrators, and account statuses."
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="ef-card group p-5 flex items-center gap-4 hover:border-primary/25 hover:-translate-y-0.5 ef-stagger-item" style={{ ["--stagger-index" as string]: 1 }}>
          <div className="w-11 h-11 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0 ef-icon-pop">
            <Users size={20} />
          </div>
          <div>
            <p className="ef-section-label">Total Members</p>
            <p className="font-display text-2xl font-semibold text-ink tabular-nums mt-0.5">
              <AnimatedNumber value={users.length} />
            </p>
          </div>
        </div>
        <div className="ef-card group p-5 flex items-center gap-4 hover:border-emerald-300 hover:-translate-y-0.5 ef-stagger-item" style={{ ["--stagger-index" as string]: 2 }}>
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center shrink-0 ef-icon-pop">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <p className="ef-section-label">Active Accounts</p>
            <p className="font-display text-2xl font-semibold text-ink tabular-nums mt-0.5">
              <AnimatedNumber value={activeCount} />
            </p>
          </div>
        </div>
        <div className="ef-card group p-5 flex items-center gap-4 hover:border-accent/30 hover:-translate-y-0.5 ef-stagger-item" style={{ ["--stagger-index" as string]: 3 }}>
          <div className="w-11 h-11 rounded-xl bg-accent-soft text-accent border border-accent/20 flex items-center justify-center shrink-0 ef-icon-pop">
            <ShieldCheck size={20} />
          </div>
          <div>
            <p className="ef-section-label">Administrators</p>
            <p className="font-display text-2xl font-semibold text-ink tabular-nums mt-0.5">
              <AnimatedNumber value={adminCount} />
            </p>
          </div>
        </div>
      </div>

      <div className="ef-card overflow-hidden">
        <div className="px-5 py-4 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-sm font-bold text-ink">Registered Accounts</h2>
          <div className="w-full sm:w-72">
            <Input
              allowClear
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              prefix={<Search size={15} className="text-ink-muted mr-1" />}
              placeholder="Search name, email, or ID..."
            />
          </div>
        </div>

        <Table
          className="ef-table"
          dataSource={filteredUsers}
          columns={columns}
          loading={loading}
          rowKey="_id"
          scroll={{ x: "max-content" }}
          pagination={{ pageSize: 10, hideOnSinglePage: true, showSizeChanger: false }}
          locale={{
            emptyText: (
              <div className="py-12 flex flex-col items-center gap-3 text-center">
                <div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center">
                  <Users size={22} />
                </div>
                <p className="text-sm font-semibold text-ink">No users found</p>
              </div>
            ),
          }}
        />
      </div>
    </div>
  );
}

export default UsersList;
