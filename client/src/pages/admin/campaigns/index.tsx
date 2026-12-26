import { Button, message, Table, Tooltip } from "antd";
import dayjs from "dayjs";
import { ListCheck, Pencil, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { deleteCampaign, getCampaigns } from "../../../api/campaigns.api";
import PageTitle from "../../../components/common/page-title";
import { getApiErrorMessage } from "../../../lib/api-error";
import { CampaignType } from "../../../types";
import CampaignDonations from "./campaign-donations";

function CampaignsPage() {
  const navigate = useNavigate();
  const [campaigns, setCampaigns] = useState<CampaignType[]>([]);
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

  const columns = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Organizer", dataIndex: "organizer", key: "organizer" },
    {
      title: "Target Amount",
      dataIndex: "targetAmount",
      key: "targetAmount",
      render: (targetAmount: number) => `$${targetAmount}`,
    },
    {
      title: "Collected Amount",
      dataIndex: "collectedAmount",
      key: "collectedAmount",
      render: (collectedAmount: number) => `$${collectedAmount}`,
    },
    {
      title: "Is Active",
      dataIndex: "isActive",
      key: "isActive",
      render: (isActive: boolean) => (isActive ? "Yes" : "No"),
    },
    {
      title: "Created At",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (createdAt: string) => dayjs(createdAt).format("MMM DD, YYYY hh:mm A"),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_text: string, record: CampaignType) => (
        <div className="flex gap-5">
          <Tooltip title="View Donations">
            <Button
              size="small"
              className="border-primary border"
              onClick={() => {
                setSelectedCampaign(record);
                setShowCampaignDonations(true);
              }}
            >
              <ListCheck size={13} />
            </Button>
          </Tooltip>
          <Button
            size="small"
            className="border-primary border"
            onClick={() => onDelete(record._id)}
          >
            <Trash2 size={13} />
          </Button>
          <Button
            size="small"
            className="border-primary border"
            onClick={() => navigate(`/admin/campaigns/edit/${record._id}`)}
          >
            <Pencil size={13} />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center">
        <PageTitle title="Campaigns" />
        <Button type="primary" onClick={() => navigate("/admin/campaigns/create")}>
          Create Campaign
        </Button>
      </div>

      <Table columns={columns} dataSource={campaigns} loading={loading} rowKey="_id" />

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
