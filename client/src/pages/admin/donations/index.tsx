import { message, Table } from "antd";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { getAllDonations } from "../../../api/donations.api";
import PageTitle from "../../../components/common/page-title";
import { getApiErrorMessage } from "../../../lib/api-error";
import { DonationType } from "../../../types";

function AdminDonationsPage() {
  const [donations, setDonations] = useState<DonationType[]>([]);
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

  const columns = [
    {
      title: "Campaign",
      dataIndex: "campaign",
      render: (_text: string, record: DonationType) => record.campaign?.name,
    },
    {
      title: "Donor",
      dataIndex: "donor",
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

export default AdminDonationsPage;
