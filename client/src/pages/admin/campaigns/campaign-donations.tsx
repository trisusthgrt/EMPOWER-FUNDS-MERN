import { message, Modal, Table, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import { HandCoins, HeartHandshake } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { getDonationsByCampaign } from "../../../api/donations.api";
import { getApiErrorMessage } from "../../../lib/api-error";
import { formatCurrency, formatDateTime, getInitials } from "../../../lib/format";
import { CampaignType, DonationType } from "../../../types";

function CampaignDonations({
  open,
  setOpen,
  selectedCampaign,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  selectedCampaign: CampaignType;
}) {
  const [donations, setDonations] = useState<DonationType[]>([]);
  const [loading, setLoading] = useState(false);

  const getData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getDonationsByCampaign(selectedCampaign._id);
      setDonations(response.data);
    } catch (error) {
      message.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, [selectedCampaign._id]);

  useEffect(() => {
    if (selectedCampaign) {
      getData();
    }
  }, [selectedCampaign, getData]);

  const totalAmount = useMemo(
    () => donations.reduce((sum, item) => sum + (item.amount || 0), 0),
    [donations]
  );

  const columns: ColumnsType<DonationType> = [
    {
      title: "Donor",
      dataIndex: "user",
      key: "user",
      render: (_text, record) => (
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-full bg-primary-soft text-primary text-[11px] font-bold flex items-center justify-center shrink-0">
            {getInitials(record.user?.name)}
          </span>
          <span className="font-semibold text-ink whitespace-nowrap">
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
    <Modal
      open={open}
      onCancel={() => setOpen(false)}
      title={
        <div className="flex items-center gap-2.5 pr-6">
          <div className="w-9 h-9 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
            <HandCoins size={18} />
          </div>
          <div className="min-w-0">
            <p className="text-base font-bold text-ink truncate">
              {selectedCampaign.name}
            </p>
            <p className="text-xs font-medium text-ink-muted">
              Campaign donation log
            </p>
          </div>
        </div>
      }
      centered
      width={860}
      footer={null}
    >
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="p-3.5 rounded-xl bg-canvas border border-line">
          <p className="ef-section-label">Contributions</p>
          <p className="font-display text-xl font-semibold text-ink tabular-nums mt-0.5">
            {donations.length}
          </p>
        </div>
        <div className="p-3.5 rounded-xl bg-canvas border border-line">
          <p className="ef-section-label">Total Raised</p>
          <p className="font-display text-xl font-semibold text-primary tabular-nums mt-0.5">
            {formatCurrency(totalAmount)}
          </p>
        </div>
      </div>

      <div className="border border-line rounded-xl overflow-hidden">
        <Table
          className="ef-table"
          columns={columns}
          dataSource={donations}
          loading={loading}
          rowKey="_id"
          scroll={{ x: "max-content" }}
          pagination={{ pageSize: 8, hideOnSinglePage: true, showSizeChanger: false }}
          locale={{
            emptyText: (
              <div className="py-10 flex flex-col items-center gap-2 text-center">
                <HeartHandshake size={22} className="text-ink-muted" />
                <p className="text-xs text-ink-muted">
                  No donations recorded for this campaign yet.
                </p>
              </div>
            ),
          }}
        />
      </div>
    </Modal>
  );
}

export default CampaignDonations;
