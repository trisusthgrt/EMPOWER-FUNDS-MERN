import { Button, message, Table, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import { Compass, HandCoins, HeartHandshake, ReceiptText } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDonationsByUser } from "../../../api/donations.api";
import PageTitle from "../../../components/common/page-title";
import AnimatedNumber from "../../../components/common/animated-number";
import { getApiErrorMessage } from "../../../lib/api-error";
import { formatCurrency, formatDateTime } from "../../../lib/format";
import useAuthStore from "../../../store/auth.store";
import { DonationType } from "../../../types";

function DonationsPage() {
  const [donations, setDonations] = useState<DonationType[]>([]);
  const currentUser = useAuthStore((state) => state.currentUser);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const getData = useCallback(async () => {
    if (!currentUser?._id) {
      return;
    }

    try {
      setLoading(true);
      const response = await getDonationsByUser(currentUser._id);
      setDonations(response.data);
    } catch (error) {
      message.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, [currentUser?._id]);

  useEffect(() => {
    getData();
  }, [getData]);

  const totalGiven = useMemo(
    () => donations.reduce((sum, item) => sum + (item.amount || 0), 0),
    [donations]
  );

  const columns: ColumnsType<DonationType> = [
    {
      title: "Campaign",
      dataIndex: "campaign",
      key: "campaign",
      render: (_text, record) => (
        <button
          type="button"
          onClick={() => record.campaign?._id && navigate(`/campaign/${record.campaign._id}`)}
          className="font-semibold text-ink hover:text-primary text-left transition-colors cursor-pointer"
        >
          {record.campaign?.name || "Deleted Campaign"}
        </button>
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
        eyebrow="Giving History"
        title="My Donations"
        subtitle="Review every contribution you have made and access payment references."
        action={
          <Button
            type="primary"
            icon={<Compass size={16} />}
            onClick={() => navigate("/")}
          >
            Explore Causes
          </Button>
        }
      />

      {/* Quick Totals */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="ef-card group p-5 flex items-center gap-4 hover:border-primary/25 hover:-translate-y-0.5 ef-stagger-item" style={{ ["--stagger-index" as string]: 1 }}>
          <div className="w-11 h-11 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0 ef-icon-pop">
            <ReceiptText size={20} />
          </div>
          <div>
            <p className="ef-section-label">Total Contributions</p>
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
            <p className="ef-section-label">Total Contributed</p>
            <p className="font-display text-2xl font-semibold text-ink tabular-nums mt-0.5">
              <AnimatedNumber
                value={totalGiven}
                formatter={(v) => formatCurrency(Math.round(v))}
              />
            </p>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="ef-card overflow-hidden">
        <div className="px-5 py-4 border-b border-line flex items-center justify-between gap-3">
          <h2 className="text-sm font-bold text-ink">Transaction Records</h2>
          <span className="text-xs text-ink-muted tabular-nums">
            {donations.length} {donations.length === 1 ? "record" : "records"}
          </span>
        </div>

        <Table
          className="ef-table"
          columns={columns}
          dataSource={donations}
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
                <div>
                  <p className="text-sm font-semibold text-ink">No donations yet</p>
                  <p className="text-xs text-ink-muted mt-1">
                    Support a campaign to see your impact history here.
                  </p>
                </div>
                <Button type="primary" size="small" onClick={() => navigate("/")}>
                  Browse Campaigns
                </Button>
              </div>
            ),
          }}
        />
      </div>
    </div>
  );
}

export default DonationsPage;
