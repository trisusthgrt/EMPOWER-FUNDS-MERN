import { Button, message, Skeleton, Table, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  ArrowRight,
  FolderKanban,
  HandCoins,
  HeartHandshake,
  ReceiptText,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAdminReports } from "../../../api/reports.api";
import PageTitle from "../../../components/common/page-title";
import ReportCard from "../../../components/reports/report-card";
import { getApiErrorMessage } from "../../../lib/api-error";
import { formatCurrency, formatDateTime, getInitials } from "../../../lib/format";
import { AdminReports, DonationType } from "../../../types";

function AdminReportsPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [reports, setReports] = useState<AdminReports>({
    totalUsers: 0,
    totalCampaigns: 0,
    totalDonations: 0,
    totalAmount: 0,
    lastFiveDonations: [],
  });

  const getData = async () => {
    try {
      setLoading(true);
      const response = await getAdminReports();
      setReports(response.data);
    } catch (error) {
      message.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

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
        eyebrow="Admin Analytics"
        title="Platform Reports"
        subtitle="Real-time overview of community growth, campaign performance, and giving volume."
        action={
          <Button
            icon={<ArrowRight size={15} />}
            iconPosition="end"
            onClick={() => navigate("/admin/donations")}
          >
            All Donations
          </Button>
        }
      />

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="ef-card p-6">
              <Skeleton active paragraph={{ rows: 2 }} />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          <ReportCard
            title="Total Users"
            value={reports.totalUsers}
            icon={<Users size={19} />}
            caption="Registered platform accounts"
            tone="primary"
          />
          <ReportCard
            title="Total Campaigns"
            value={reports.totalCampaigns}
            icon={<FolderKanban size={19} />}
            caption="Published fundraising initiatives"
            tone="slate"
          />
          <ReportCard
            title="Total Donations"
            value={reports.totalDonations}
            icon={<ReceiptText size={19} />}
            caption="Completed Stripe contributions"
            tone="accent"
          />
          <ReportCard
            title="Amount Collected"
            value={reports.totalAmount}
            showCurrency
            icon={<HandCoins size={19} />}
            caption="Gross funds raised to date"
            tone="emerald"
          />
        </div>
      )}

      <div className="ef-card overflow-hidden">
        <div className="px-5 py-4 border-b border-line flex items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-ink">Last 5 Donations</h2>
            <p className="text-xs text-ink-muted mt-0.5">
              Latest verified transactions across the platform
            </p>
          </div>
        </div>

        <Table
          className="ef-table"
          columns={columns}
          dataSource={reports.lastFiveDonations}
          loading={loading}
          rowKey="_id"
          scroll={{ x: "max-content" }}
          pagination={false}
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

export default AdminReportsPage;
