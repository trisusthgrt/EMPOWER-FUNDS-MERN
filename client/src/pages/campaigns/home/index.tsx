import { message, Progress, Spin } from "antd";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCampaigns } from "../../../api/campaigns.api";
import PageTitle from "../../../components/common/page-title";
import { getApiErrorMessage } from "../../../lib/api-error";
import { getCampaignImage } from "../../../lib/campaign-image";
import { CampaignType } from "../../../types";

function Homepage() {
  const [campaigns, setCampaigns] = useState<CampaignType[]>([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const getData = async () => {
    try {
      setLoading(true);
      const response = await getCampaigns();
      setCampaigns(response.data.filter((campaign) => campaign.isActive));
    } catch (error) {
      message.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <PageTitle title="Campaigns..." />
      {loading && (
        <div className="flex justify-center items-center h-96">
          <Spin />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-5">
        {campaigns.map((campaign) => (
          <div
            className="rounded border border-solid hover:border-primary cursor-pointer"
            key={campaign._id}
            onClick={() => navigate(`/campaign/${campaign._id}`)}
          >
            <img
              src={getCampaignImage(campaign.images)}
              alt={campaign.name}
              className="rounded-t w-full h-52 object-cover"
            />

            <div className="flex flex-col gap-1 p-3">
              <h1 className="text-sm font-semibold">{campaign.name}</h1>
            </div>

            <div className="px-2 pb-2">
              <Progress
                percent={Number(
                  ((campaign.collectedAmount / campaign.targetAmount) * 100).toFixed(2)
                )}
              />
              <h1 className="text-xs text-black">
                $ {campaign.collectedAmount} raised of $ {campaign.targetAmount}
              </h1>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Homepage;
