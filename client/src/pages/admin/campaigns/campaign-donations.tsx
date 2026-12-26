import { message, Modal, Table } from "antd";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { getDonationsByCampaign } from "../../../api/donations.api";
import { getApiErrorMessage } from "../../../lib/api-error";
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

  const getData = async () => {
    try {
      setLoading(true);
      const response = await getDonationsByCampaign(selectedCampaign._id);
      setDonations(response.data);
    } catch (error) {
      message.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedCampaign) {
      getData();
    }
  }, [selectedCampaign]);

  const columns = [
    {
      title: "User",
      dataIndex: "user",
      key: "user",
      render: (_text: string, record: DonationType) => record.user?.name,
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (_text: string, record: DonationType) => `$${record.amount}`,
    },
    {
      title: "Payment Id",
      dataIndex: "paymentId",
      key: "paymentId",
    },
    {
      title: "Date & Time",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (_text: string, record: DonationType) =>
        dayjs(record.createdAt).format("MMMM DD, YYYY h:mm A"),
    },
  ];

  return (
    <Modal
      open={open}
      onCancel={() => setOpen(false)}
      title={`Donations for ${selectedCampaign.name}`}
      centered
      width={800}
      footer={null}
    >
      <Table
        columns={columns}
        dataSource={donations}
        loading={loading}
        rowKey="_id"
        locale={{ emptyText: "No donations for this campaign" }}
      />
    </Modal>
  );
}

export default CampaignDonations;
