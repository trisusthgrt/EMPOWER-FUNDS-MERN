import { message, Spin, Table } from "antd";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { getUserReports } from "../../../api/reports.api";
import PageTitle from "../../../components/common/page-title";
import ReportCard from "../../../components/reports/report-card";
import { getApiErrorMessage } from "../../../lib/api-error";
import useAuthStore from "../../../store/auth.store";
import { DonationType, UserReports } from "../../../types";

function UserReportsPage() {
  const currentUser = useAuthStore((state) => state.currentUser);
  const [loading, setLoading] = useState(false);
  const [reports, setReports] = useState<UserReports>({
    totalDonations: 0,
    totalAmount: 0,
    lastFiveDonations: [],
  });

  const getData = async () => {
    if (!currentUser?._id) {
      return;
    }

    try {
      setLoading(true);
      const response = await getUserReports(currentUser._id);
      setReports(response.data);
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
      <PageTitle title="Reports" />

      {loading && (
        <div className="flex justify-center items-center h-96">
          <Spin />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mt-7">
        <ReportCard title="Total Donations" value={reports.totalDonations} />
        <ReportCard title="Amount Donated" value={reports.totalAmount} showCurrency />
      </div>

      <div className="mt-7">
        <h1 className="text-lg font-bold">Last 5 Donations</h1>
        <Table
          columns={columns}
          dataSource={reports.lastFiveDonations}
          rowKey="_id"
          locale={{ emptyText: "No donations yet" }}
        />
      </div>
    </div>
  );
}

export default UserReportsPage;
