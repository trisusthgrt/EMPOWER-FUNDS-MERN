import { Button, Image, Skeleton, message } from "antd";
import {
  ArrowLeft,
  Calendar,
  CalendarClock,
  CheckCircle2,
  Expand,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Tag,
  UserRound,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCampaignById } from "../../../api/campaigns.api";
import DonationsCard from "../../../components/campaigns/donations-card";
import CampaignMedia from "../../../components/common/campaign-media";
import Reveal from "../../../components/common/reveal";
import { getApiErrorMessage } from "../../../lib/api-error";
import { getCampaignImage } from "../../../lib/campaign-image";
import { isVideoUrl } from "../../../lib/media";
import {
  formatCategory,
  formatShortDate,
  getDaysRemaining,
} from "../../../lib/format";
import { CampaignType } from "../../../types";

function CampaignInfoPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [campaignData, setCampaignData] = useState<CampaignType | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const params = useParams();

  const getData = useCallback(async () => {
    if (!params.id) {
      return;
    }

    try {
      setLoading(true);
      const response = await getCampaignById(params.id);
      setCampaignData(response.data);
      setActiveImageIndex(0);
    } catch (error) {
      message.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, [params.id]);

  useEffect(() => {
    getData();
  }, [getData]);

  const images =
    campaignData?.images && campaignData.images.length > 0
      ? campaignData.images
      : [getCampaignImage(campaignData?.images)];

  const activeImage = images[activeImageIndex] || getCampaignImage(campaignData?.images);
  const daysLeft = getDaysRemaining(campaignData?.endDate);

  const scrollToDonate = () => {
    document.getElementById("donate-panel")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <Button
          type="default"
          icon={<ArrowLeft size={16} />}
          onClick={() => navigate("/")}
        >
          Back to Campaigns
        </Button>

        {campaignData && (
          <Button
            type="primary"
            icon={<HeartHandshake size={16} />}
            onClick={scrollToDonate}
            className="lg:hidden"
          >
            Donate
          </Button>
        )}
      </div>

      {/* Loading Skeleton */}
      {loading && !campaignData && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 flex flex-col gap-5">
            <Skeleton.Node
              active
              style={{ width: "100%", height: 380, borderRadius: 20 }}
            />
            <div className="ef-card p-6">
              <Skeleton active paragraph={{ rows: 5 }} />
            </div>
          </div>
          <div className="lg:col-span-4">
            <div className="ef-card p-6">
              <Skeleton active paragraph={{ rows: 7 }} />
            </div>
          </div>
        </div>
      )}

      {/* Campaign Content */}
      {campaignData && (
        <>
          {/* Heading Header */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary-soft text-primary border border-primary/15">
                <Tag size={12} />
                {formatCategory(campaignData.category)}
              </span>

              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                  campaignData.isActive
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-gray-100 text-ink-secondary border-line"
                }`}
              >
                {campaignData.isActive ? (
                  <span className="ef-live-dot" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-ink-muted" />
                )}
                {campaignData.isActive ? "Active Campaign" : "Inactive"}
              </span>

              {daysLeft !== null && daysLeft >= 0 && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-accent-soft text-accent border border-accent/20">
                  <CalendarClock size={12} />
                  {daysLeft === 0 ? "Final day" : `${daysLeft} days left`}
                </span>
              )}
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight leading-[1.15]">
              {campaignData.name}
            </h1>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Column */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              {/* Gallery */}
              <div className="ef-card overflow-hidden">
                <div className="relative aspect-[16/10] w-full bg-primary-soft overflow-hidden group">
                  {isVideoUrl(activeImage) ? (
                    <CampaignMedia
                      src={activeImage}
                      alt={campaignData.name}
                      className="!w-full !h-full object-cover ef-fade-in"
                      controls
                    />
                  ) : (
                    <Image
                      key={activeImage}
                      src={activeImage}
                      alt={campaignData.name}
                      width="100%"
                      height="100%"
                      className="!w-full !h-full object-cover ef-fade-in"
                      rootClassName="!block !w-full !h-full"
                      preview={{
                        mask: (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                            <Expand size={14} />
                            View full image
                          </span>
                        ),
                      }}
                    />
                  )}
                </div>

                {images.length > 1 && (
                  <div className="p-3 sm:p-4 bg-surface border-t border-line flex gap-2.5 overflow-x-auto no-scrollbar">
                    {images.map((img, index) => (
                      <button
                        key={`${img}-${index}`}
                        type="button"
                        onClick={() => setActiveImageIndex(index)}
                        className={`relative w-20 h-16 sm:w-24 sm:h-[72px] rounded-xl overflow-hidden shrink-0 border-2 transition-all duration-200 cursor-pointer active:scale-95 ${
                          activeImageIndex === index
                            ? "border-primary ring-2 ring-primary/20 scale-[1.02]"
                            : "border-transparent opacity-70 hover:opacity-100 hover:-translate-y-0.5"
                        }`}
                      >
                        <CampaignMedia
                          src={img}
                          alt={`${campaignData.name} preview ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Meta Strip */}
              <Reveal delay={60}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="ef-card p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                    <UserRound size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="ef-section-label">Organizer</p>
                    <p className="text-sm font-semibold text-ink truncate mt-0.5">
                      {campaignData.organizer}
                    </p>
                  </div>
                </div>

                <div className="ef-card p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                    <Calendar size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="ef-section-label">Start Date</p>
                    <p className="text-sm font-semibold text-ink truncate mt-0.5">
                      {formatShortDate(campaignData.startDate)}
                    </p>
                  </div>
                </div>

                <div className="ef-card p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent-soft text-accent flex items-center justify-center shrink-0">
                    <CalendarClock size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="ef-section-label">End Date</p>
                    <p className="text-sm font-semibold text-ink truncate mt-0.5">
                      {formatShortDate(campaignData.endDate)}
                    </p>
                  </div>
                </div>
              </div>
              </Reveal>

              {/* Campaign Story */}
              <Reveal delay={120}>
              <div className="ef-card p-6 sm:p-7">
                <h2 className="font-display text-xl font-semibold text-ink mb-3">
                  About this campaign
                </h2>
                <p className="text-sm sm:text-[15px] text-ink-secondary leading-[1.8] whitespace-pre-line">
                  {campaignData.description}
                </p>
              </div>
              </Reveal>

              {/* Trust Strip */}
              <Reveal delay={160}>
              <div className="ef-card p-5 sm:p-6 bg-primary-soft/45 border-primary/15">
                <div className="flex items-center gap-2 mb-4">
                  <ShieldCheck size={18} className="text-primary" />
                  <h3 className="text-sm font-bold text-ink">
                    EmpowerFunds Giving Guarantee
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={16}
                      className="text-emerald-700 shrink-0 mt-0.5"
                    />
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      Donations are recorded securely and update campaign progress immediately.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Sparkles size={16} className="text-primary shrink-0 mt-0.5" />
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      Every donation updates campaign progress in real time.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <HeartHandshake
                      size={16}
                      className="text-accent shrink-0 mt-0.5"
                    />
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      Access full receipts anytime in your personal donations log.
                    </p>
                  </div>
                </div>
              </div>
              </Reveal>
            </div>

            {/* Right Column — Sticky Donation Panel */}
            <aside
              id="donate-panel"
              className="lg:col-span-4 lg:sticky lg:top-24 scroll-mt-24 ef-fade-up"
              style={{ animationDelay: "120ms" }}
            >
              <DonationsCard
                campaignData={campaignData}
                reloadCampaignData={getData}
              />
            </aside>
          </div>
        </>
      )}
    </div>
  );
}

export default CampaignInfoPage;
