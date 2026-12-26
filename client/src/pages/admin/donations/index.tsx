import { Input, message, Table, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import { HandCoins, HeartHandshake, ReceiptText, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getAllDonations } from "../../../api/donations.api";
import PageTitle from "../../../components/common/page-title";
import AnimatedNumber from "../../../components/common/animated-number";
import { getApiErrorMessage } from "../../../lib/api-error";
import { formatCurrency, formatDateTime, getInitials } from "../../../lib/format";
import { DonationType } from "../../../types";

function AdminDonationsPage() {
  const [donations, setDonations] = useState<DonationType[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const getData = async () => {
    try {
      setLoading(true);
      const response = await getAllDonations();
      setDonations(response.data);
    } catch (error) {
      message.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const filteredDonations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return donations;
    return donations.filter(
      (d) =>
        d.campaign?.name?.toLowerCase().includes(q) ||
        d.user?.name?.toLowerCase().includes(q) ||
        d.paymentId?.toLowerCase().includes(q)
    );
  }, [donations, searchQuery]);

  const totalCollected = useMemo(
    () => donations.reduce((sum, item) => sum + (item.amount || 0), 0),
    [donations]
  );

  const columns: ColumnsType<DonationType> = [
    {
      title: "Campaign",
      dataIndex: "campaign",
      key: "campaign",
      render: (_text, record) => (
        <span className="font-semibold text-ink">
          {record.campaign?.name || "Deleted Campaign"}
        </span>
      ),
    },
    {
      title: "Donor",
      dataIndex: "donor",
      key: "donor",
      render: (_text, record) => (
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-full bg-primary-soft text-primary text-[11px] font-bold flex items-center justify-center shrink-0">
            {getInitials(record.user?.name)}
          </span>
          <span className="text-sm text-ink whitespace-nowrap">
            {record.user?.name || "Anonymous"}
          </span>
        </div>
      ),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (_text, record) => (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 tabular-nums">
          {formatCurrency(record.amount)}
        </span>
      ),
    },
    {
      title: "Payment ID",
      dataIndex: "paymentId",
      key: "paymentId",
      render: (paymentId: string) => (
        <Typography.Text
          copyable={{ text: paymentId }}
          className="!text-xs !text-ink-secondary font-mono"
        >
          {paymentId ? `${paymentId.slice(0, 18)}${paymentId.length > 18 ? "..." : ""}` : "—"}
        </Typography.Text>
      ),
    },
    {
      title: "Date & Time",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (_text, record) => (
        <span className="text-xs text-ink-secondary whitespace-nowrap">
          {formatDateTime(record.createdAt)}
        </span>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageTitle
        eyebrow="Admin Workspace"
        title="Donations"
        subtitle="Audit all contributions processed across every campaign on EmpowerFunds."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="ef-card group p-5 flex items-center gap-4 hover:border-primary/25 hover:-translate-y-0.5 ef-stagger-item" style={{ ["--stagger-index" as string]: 1 }}>
          <div className="w-11 h-11 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0 ef-icon-pop">
            <ReceiptText size={20} />
          </div>
          <div>
            <p className="ef-section-label">Total Transactions</p>
            <p className="font-display text-2xl font-semibold text-ink tabular-nums mt-0.5">
              <AnimatedNumber value={donations.length} />
            </p>
          </div>
        </div>
        <div className="ef-card group p-5 flex items-center gap-4 hover:border-emerald-300 hover:-translate-y-0.5 ef-stagger-item" style={{ ["--stagger-index" as string]: 2 }}>
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center shrink-0 ef-icon-pop">
            <HandCoins size={20} />
          </div>
          <div>
            <p className="ef-section-label">Total Collected</p>
            <p className="font-display text-2xl font-semibold text-ink tabular-nums mt-0.5">
              <AnimatedNumber
                value={totalCollected}
                formatter={(v) => formatCurrency(Math.round(v))}
              />
            </p>
          </div>
        </div>
      </div>

      <div className="ef-card overflow-hidden">
        <div className="px-5 py-4 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-sm font-bold text-ink">All Transactions</h2>
          <div className="w-full sm:w-72">
            <Input
              allowClear
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              prefix={<Search size={15} className="text-ink-muted mr-1" />}
              placeholder="Search campaign, donor, ID..."
            />
          </div>
        </div>

        <Table
          className="ef-table"
          columns={columns}
          dataSource={filteredDonations}
          loading={loading}
          rowKey="_id"
          scroll={{ x: "max-content" }}
          pagination={{ pageSize: 10, hideOnSinglePage: true, showSizeChanger: false }}
          locale={{
            emptyText: (
              <div className="py-12 flex flex-col items-center gap-3 text-center">
                <div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center">
                  <HeartHandshake size={22} />
                </div>
                <p className="text-sm font-semibold text-ink">No donations yet</p>
              </div>
            ),
          }}
        />
      </div>
    </div>
  );
}

export default AdminDonationsPage;
