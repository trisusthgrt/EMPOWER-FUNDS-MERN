import { Button, Input, message, Popconfirm, Progress, Table, Tooltip } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  CheckCircle2,
  FolderKanban,
  ListCheck,
  Pencil,
  Plus,
  Search,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { deleteCampaign, getCampaigns } from "../../../api/campaigns.api";
import PageTitle from "../../../components/common/page-title";
import AnimatedNumber from "../../../components/common/animated-number";
import CampaignMedia from "../../../components/common/campaign-media";
import { getApiErrorMessage } from "../../../lib/api-error";
import { getCampaignImage } from "../../../lib/campaign-image";
import {
  formatCategory,
  formatCurrency,
  formatShortDate,
  getProgressPercent,
} from "../../../lib/format";
import { CampaignType } from "../../../types";
import CampaignDonations from "./campaign-donations";

function CampaignsPage() {
  const navigate = useNavigate();
  const [campaigns, setCampaigns] = useState<CampaignType[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCampaign, setSelectedCampaign] = useState<CampaignType | null>(null);
  const [showCampaignDonations, setShowCampaignDonations] = useState(false);
  const [loading, setLoading] = useState(false);

  const getData = async () => {
    try {
      setLoading(true);
      const response = await getCampaigns();
      setCampaigns(response.data);
    } catch (error) {
      message.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const onDelete = async (id: string) => {
    try {
      setLoading(true);
      await deleteCampaign(id);
      message.success("Campaign deleted successfully");
      getData();
    } catch (error) {
      message.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const filteredCampaigns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return campaigns;
    return campaigns.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.organizer?.toLowerCase().includes(q) ||
        c.category?.toLowerCase().includes(q)
    );
  }, [campaigns, searchQuery]);

  const activeCount = useMemo(
    () => campaigns.filter((c) => c.isActive).length,
    [campaigns]
  );
  const totalRaised = useMemo(
    () => campaigns.reduce((sum, c) => sum + (c.collectedAmount || 0), 0),
    [campaigns]
  );

  const columns: ColumnsType<CampaignType> = [
    {
      title: "Campaign",
      dataIndex: "name",
      key: "name",
      render: (_text, record) => (
        <div className="flex items-center gap-3 min-w-[220px]">
          <CampaignMedia
            src={getCampaignImage(record.images)}
            alt={record.name}
            className="w-12 h-9 rounded-lg object-cover border border-line shrink-0"
          />
          <div className="min-w-0">
            <p className="font-semibold text-ink truncate max-w-[240px]">
              {record.name}
            </p>
            <p className="text-xs text-ink-muted truncate">
              {formatCategory(record.category)} · {record.organizer}
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Progress",
      key: "progress",
      render: (_text, record) => {
        const percent = getProgressPercent(record.collectedAmount, record.targetAmount);
        return (
          <div className="min-w-[160px]">
            <div className="flex items-center justify-between text-xs mb-1 tabular-nums">
              <span className="font-bold text-ink">
                {formatCurrency(record.collectedAmount)}
              </span>
              <span className="text-ink-muted">
                of {formatCurrency(record.targetAmount)}
              </span>
            </div>
            <Progress
              percent={percent}
              showInfo={false}
              size="small"
              strokeColor={percent >= 100 ? "#15803D" : "#0F3D3E"}
            />
          </div>
        );
      },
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
      title: "Created",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (createdAt: string) => (
        <span className="text-xs text-ink-secondary whitespace-nowrap">
          {formatShortDate(createdAt)}
        </span>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      fixed: "right",
      render: (_text, record) => (
        <div className="flex items-center gap-2">
          <Tooltip title="View Donations">
            <Button
              size="small"
              icon={<ListCheck size={14} />}
              onClick={() => {
                setSelectedCampaign(record);
                setShowCampaignDonations(true);
              }}
            />
          </Tooltip>
          <Tooltip title="Edit Campaign">
            <Button
              size="small"
              icon={<Pencil size={14} />}
              onClick={() => navigate(`/admin/campaigns/edit/${record._id}`)}
            />
          </Tooltip>
          <Popconfirm
            title="Delete this campaign?"
            description="This action cannot be undone."
            okText="Delete"
            okButtonProps={{ danger: true }}
            onConfirm={() => onDelete(record._id)}
          >
            <Tooltip title="Delete Campaign">
              <Button size="small" danger icon={<Trash2 size={14} />} />
            </Tooltip>
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageTitle
        eyebrow="Admin Workspace"
        title="Campaigns"
        subtitle="Create, monitor, and manage fundraising campaigns across the platform."
        action={
          <Button
            type="primary"
            icon={<Plus size={16} />}
            onClick={() => navigate("/admin/campaigns/create")}
          >
            Create Campaign
          </Button>
        }
      />

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="ef-card group p-5 flex items-center gap-4 hover:border-primary/25 hover:-translate-y-0.5 ef-stagger-item" style={{ ["--stagger-index" as string]: 1 }}>
          <div className="w-11 h-11 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0 ef-icon-pop">
            <FolderKanban size={20} />
          </div>
          <div>
            <p className="ef-section-label">Total Campaigns</p>
            <p className="font-display text-2xl font-semibold text-ink tabular-nums mt-0.5">
              <AnimatedNumber value={campaigns.length} />
            </p>
          </div>
        </div>
        <div className="ef-card group p-5 flex items-center gap-4 hover:border-emerald-300 hover:-translate-y-0.5 ef-stagger-item" style={{ ["--stagger-index" as string]: 2 }}>
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center shrink-0 ef-icon-pop">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <p className="ef-section-label">Active Now</p>
            <p className="font-display text-2xl font-semibold text-ink tabular-nums mt-0.5">
              <AnimatedNumber value={activeCount} />
            </p>
          </div>
        </div>
        <div className="ef-card group p-5 flex items-center gap-4 hover:border-accent/30 hover:-translate-y-0.5 ef-stagger-item" style={{ ["--stagger-index" as string]: 3 }}>
          <div className="w-11 h-11 rounded-xl bg-accent-soft text-accent border border-accent/20 flex items-center justify-center shrink-0 ef-icon-pop">
            <TrendingUp size={20} />
          </div>
          <div>
            <p className="ef-section-label">Total Raised</p>
            <p className="font-display text-2xl font-semibold text-ink tabular-nums mt-0.5">
              <AnimatedNumber
                value={totalRaised}
                formatter={(v) => formatCurrency(Math.round(v))}
              />
            </p>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="ef-card overflow-hidden">
        <div className="px-5 py-4 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-sm font-bold text-ink">All Campaigns</h2>
          <div className="w-full sm:w-72">
            <Input
              allowClear
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              prefix={<Search size={15} className="text-ink-muted mr-1" />}
              placeholder="Search by name, organizer..."
            />
          </div>
        </div>

        <Table
          className="ef-table"
          columns={columns}
          dataSource={filteredCampaigns}
          loading={loading}
          rowKey="_id"
          scroll={{ x: "max-content" }}
          pagination={{ pageSize: 10, hideOnSinglePage: true, showSizeChanger: false }}
          locale={{
            emptyText: (
              <div className="py-12 flex flex-col items-center gap-3 text-center">
                <div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center">
                  <FolderKanban size={22} />
                </div>
                <p className="text-sm font-semibold text-ink">No campaigns found</p>
              </div>
            ),
          }}
        />
      </div>

      {showCampaignDonations && selectedCampaign && (
        <CampaignDonations
          open={showCampaignDonations}
          setOpen={setShowCampaignDonations}
          selectedCampaign={selectedCampaign}
        />
      )}
    </div>
  );
}

export default CampaignsPage;
