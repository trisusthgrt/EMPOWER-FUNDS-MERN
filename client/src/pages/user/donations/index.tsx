import { message, Table } from "antd";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { getDonationsByUser } from "../../../api/donations.api";
import PageTitle from "../../../components/common/page-title";
import { getApiErrorMessage } from "../../../lib/api-error";
import useAuthStore from "../../../store/auth.store";
import { DonationType } from "../../../types";

function DonationsPage() {
  const [donations, setDonations] = useState<DonationType[]>([]);
  const currentUser = useAuthStore((state) => state.currentUser);
  const [loading, setLoading] = useState(false);

  const getData = async () => {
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
  };

  useEffect(() => {
    getData();
  }, [currentUser?._id]);

  const columns = [
    {
      title: "Campaign",
      dataIndex: "campaign",
      render: (_text: string, record: DonationType) => record.campaign?.name,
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
    <div>
      <PageTitle title="Donations" />
      <Table
        columns={columns}
        dataSource={donations}
        loading={loading}
        rowKey="_id"
        locale={{ emptyText: "No donations yet" }}
      />
    </div>
  );
}

export default DonationsPage;
