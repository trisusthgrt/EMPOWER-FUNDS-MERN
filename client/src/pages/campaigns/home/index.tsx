import { Button, Input, message, Progress, Select } from "antd";
import {
  ArrowUpRight,
  CalendarClock,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  LayoutGrid,
  Leaf,
  PawPrint,
  RotateCcw,
  Scale,
  Search,
  Sparkles,
  TrendingUp,
  Trophy,
  UserRound,
} from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCampaigns } from "../../../api/campaigns.api";
import { getApiErrorMessage } from "../../../lib/api-error";
import { getCampaignImage } from "../../../lib/campaign-image";
import AnimatedNumber from "../../../components/common/animated-number";
import CampaignMedia from "../../../components/common/campaign-media";
import {
  formatCategory,
  formatCurrency,
  getDaysRemaining,
  getProgressPercent,
} from "../../../lib/format";
import { CampaignType } from "../../../types";

const CATEGORY_FILTERS: { key: string; label: string; icon: React.ReactNode }[] = [
  { key: "all", label: "All Causes", icon: <LayoutGrid size={14} /> },
  { key: "education", label: "Education", icon: <GraduationCap size={14} /> },
  { key: "health", label: "Health", icon: <HeartPulse size={14} /> },
  { key: "environment", label: "Environment", icon: <Leaf size={14} /> },
  { key: "animals", label: "Animals", icon: <PawPrint size={14} /> },
  { key: "humanRights", label: "Human Rights", icon: <Scale size={14} /> },
  { key: "sports", label: "Sports", icon: <Trophy size={14} /> },
];

type SortOption = "newest" | "most-funded" | "closest-goal";

function CampaignCardSkeleton() {
  return (
    <div className="ef-card overflow-hidden">
      <div className="aspect-[16/10] ef-shimmer" />
      <div className="p-5 flex flex-col gap-3">
        <div className="h-3 w-24 ef-shimmer rounded-full" />
        <div className="h-5 w-4/5 ef-shimmer rounded-lg" />
        <div className="h-3.5 w-full ef-shimmer rounded-full" />
        <div className="h-3.5 w-2/3 ef-shimmer rounded-full" />
        <div className="pt-3 mt-1 border-t border-line/60 flex flex-col gap-2">
          <div className="h-2 w-full ef-shimmer rounded-full" />
          <div className="flex justify-between">
            <div className="h-3.5 w-20 ef-shimmer rounded-full" />
            <div className="h-3.5 w-16 ef-shimmer rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Homepage() {
  const [campaigns, setCampaigns] = useState<CampaignType[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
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

  const summary = useMemo(() => {
    const totalRaised = campaigns.reduce((sum, c) => sum + (c.collectedAmount || 0), 0);
    const totalGoal = campaigns.reduce((sum, c) => sum + (c.targetAmount || 0), 0);
    const overallPercent = getProgressPercent(totalRaised, totalGoal);
    return {
      count: campaigns.length,
      totalRaised,
      overallPercent,
    };
  }, [campaigns]);

  const filteredCampaigns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = campaigns.filter((campaign) => {
      const matchesCategory =
        selectedCategory === "all" || campaign.category === selectedCategory;
      const matchesQuery =
        !q ||
        campaign.name.toLowerCase().includes(q) ||
        campaign.organizer?.toLowerCase().includes(q) ||
        campaign.description?.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "most-funded") {
        return (b.collectedAmount || 0) - (a.collectedAmount || 0);
      }
      if (sortBy === "closest-goal") {
        return (
          getProgressPercent(b.collectedAmount, b.targetAmount) -
          getProgressPercent(a.collectedAmount, a.targetAmount)
        );
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [campaigns, searchQuery, selectedCategory, sortBy]);

  const hasActiveFilters = searchQuery.trim() !== "" || selectedCategory !== "all";

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSortBy("newest");
  };

  return (
    <div className="flex flex-col gap-7 sm:gap-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-primary text-white p-6 sm:p-9 lg:p-11 shadow-card">
        <div className="ef-grid-pattern absolute inset-0 opacity-50 pointer-events-none" />
        <div
          className="absolute -top-24 -right-24 w-80 h-80 rounded-full pointer-events-none ef-float-orb-1"
          style={{
            background:
              "radial-gradient(circle, rgba(212, 101, 62, 0.36) 0%, rgba(212, 101, 62, 0) 70%)",
          }}
        />
        <div
          className="absolute -bottom-28 -left-16 w-72 h-72 rounded-full pointer-events-none ef-float-orb-2"
          style={{
            background:
              "radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 70%)",
          }}
        />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#F6B499] mb-4">
              <Sparkles size={13} />
              <span>Verified Community Causes</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.12] tracking-tight">
              Support stories that move communities forward.
            </h1>
            <p className="text-sm sm:text-base text-white/75 mt-3 max-w-xl leading-relaxed">
              Explore active grassroots and nonprofit fundraisers. Every gift is tracked
              transparently with real-time progress.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-3 sm:gap-4">
            <div className="rounded-2xl bg-white/[0.08] border border-white/15 backdrop-blur-sm p-3.5 sm:p-4 transition-all duration-300 hover:bg-white/[0.13] hover:-translate-y-0.5">
              <div className="flex items-center gap-1.5 text-white/65 text-[11px] font-medium">
                <HeartHandshake size={13} className="text-[#F29F7E]" />
                <span className="truncate">Active</span>
              </div>
              <p className="font-display text-xl sm:text-2xl font-semibold text-white mt-1.5 tabular-nums">
                {loading ? "—" : <AnimatedNumber value={summary.count} />}
              </p>
            </div>
            <div className="rounded-2xl bg-white/[0.08] border border-white/15 backdrop-blur-sm p-3.5 sm:p-4 transition-all duration-300 hover:bg-white/[0.13] hover:-translate-y-0.5">
              <div className="flex items-center gap-1.5 text-white/65 text-[11px] font-medium">
                <TrendingUp size={13} className="text-[#F29F7E]" />
                <span className="truncate">Raised</span>
              </div>
              <p className="font-display text-lg sm:text-2xl font-semibold text-white mt-1.5 tabular-nums truncate">
                {loading ? (
                  "—"
                ) : (
                  <AnimatedNumber
                    value={summary.totalRaised}
                    formatter={(v) => formatCurrency(Math.round(v))}
                  />
                )}
              </p>
            </div>
            <div className="rounded-2xl bg-white/[0.08] border border-white/15 backdrop-blur-sm p-3.5 sm:p-4 transition-all duration-300 hover:bg-white/[0.13] hover:-translate-y-0.5">
              <div className="flex items-center gap-1.5 text-white/65 text-[11px] font-medium">
                <Sparkles size={13} className="text-[#F29F7E]" />
                <span className="truncate">Funded</span>
              </div>
              <p className="font-display text-xl sm:text-2xl font-semibold text-white mt-1.5 tabular-nums">
                {loading ? (
                  "—"
                ) : (
                  <AnimatedNumber
                    value={Math.round(summary.overallPercent)}
                    formatter={(v) => `${Math.round(v)}%`}
                  />
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Controls */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
          <div className="w-full md:max-w-md">
            <Input
              allowClear
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              prefix={<Search size={16} className="text-ink-muted mr-1" />}
              placeholder="Search campaigns, organizers, or keywords..."
            />
          </div>

          <div className="flex items-center gap-3 self-stretch md:self-auto justify-between md:justify-end">
            <span className="text-xs font-medium text-ink-muted whitespace-nowrap">
              {loading
                ? "Loading..."
                : `${filteredCampaigns.length} ${
                    filteredCampaigns.length === 1 ? "campaign" : "campaigns"
                  }`}
            </span>
            <Select<SortOption>
              value={sortBy}
              onChange={setSortBy}
              className="w-44"
              options={[
                { value: "newest", label: "Sort: Newest" },
                { value: "most-funded", label: "Sort: Most Funded" },
                { value: "closest-goal", label: "Sort: Closest to Goal" },
              ]}
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
          {CATEGORY_FILTERS.map((cat) => {
            const active = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap border transition-all duration-200 cursor-pointer active:scale-95 ${
                  active
                    ? "bg-primary text-white border-primary shadow-sm -translate-y-px"
                    : "bg-surface text-ink-secondary border-line hover:border-primary/35 hover:text-ink hover:-translate-y-px"
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Campaigns Grid */}
      <section>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
              <CampaignCardSkeleton key={index} />
            ))}
          </div>
        ) : filteredCampaigns.length === 0 ? (
          <div className="ef-card py-16 px-6 text-center flex flex-col items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-primary-soft text-primary flex items-center justify-center">
              <Search size={24} />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-ink">
                No matching campaigns found
              </h2>
              <p className="text-sm text-ink-secondary mt-1 max-w-sm">
                {hasActiveFilters
                  ? "Try adjusting your search query or switching to a different cause category."
                  : "There are no active campaigns available right now. Please check back soon."}
              </p>
            </div>
            {hasActiveFilters && (
              <Button icon={<RotateCcw size={15} />} onClick={resetFilters}>
                Clear all filters
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {filteredCampaigns.map((campaign, index) => {
              const percent = getProgressPercent(
                campaign.collectedAmount,
                campaign.targetAmount
              );
              const isFunded = percent >= 100;
              const daysLeft = getDaysRemaining(campaign.endDate);

              return (
                <article
                  key={`${campaign._id}-${selectedCategory}-${sortBy}`}
                  style={{ ["--stagger-index" as string]: Math.min(index, 12) }}
                  onClick={() => navigate(`/campaign/${campaign._id}`)}
                  className="ef-card-interactive ef-stagger-item group overflow-hidden flex flex-col cursor-pointer"
                >
                  {/* Cover */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-primary-soft">
                    <CampaignMedia
                      src={getCampaignImage(campaign.images)}
                      alt={campaign.name}
                      className="w-full h-full object-cover ef-media-zoom group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />

                    {/* Category Badge */}
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-surface/95 text-ink backdrop-blur-sm shadow-sm">
                      <span className="ef-live-dot" />
                      {formatCategory(campaign.category)}
                    </span>

                    {/* Funded Pill */}
                    {isFunded && (
                      <span className="absolute top-3 right-3 inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-600 text-white shadow-sm">
                        Goal Reached
                      </span>
                    )}
                  </div>

                  {/* Body */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-1.5 text-xs text-ink-muted mb-1.5">
                      <UserRound size={12} className="shrink-0" />
                      <span className="truncate font-medium">
                        {campaign.organizer || "EmpowerFunds Organizer"}
                      </span>
                    </div>

                    <h2 className="text-base font-bold text-ink leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                      {campaign.name}
                    </h2>

                    <p className="text-xs text-ink-secondary mt-2 line-clamp-2 leading-relaxed flex-1">
                      {campaign.description}
                    </p>

                    {/* Progress Section */}
                    <div className="mt-4 pt-4 border-t border-line/70">
                      <div className="flex items-baseline justify-between gap-2 mb-1.5">
                        <span className="text-sm font-bold text-ink tabular-nums">
                          {formatCurrency(campaign.collectedAmount)}
                          <span className="text-xs font-medium text-ink-muted ml-1">
                            raised
                          </span>
                        </span>
                        <span
                          className={`text-xs font-bold tabular-nums ${
                            isFunded ? "text-emerald-700" : "text-primary"
                          }`}
                        >
                          {percent}%
                        </span>
                      </div>

                      <Progress
                        percent={percent}
                        showInfo={false}
                        size="small"
                        strokeColor={isFunded ? "#15803D" : "#0F3D3E"}
                      />

                      <div className="flex items-center justify-between gap-2 mt-2.5 text-[11px] text-ink-muted">
                        <span className="tabular-nums">
                          Goal {formatCurrency(campaign.targetAmount)}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-primary group-hover:text-accent transition-colors">
                          {daysLeft !== null && daysLeft >= 0 ? (
                            <>
                              <CalendarClock size={12} />
                              {daysLeft === 0 ? "Ends today" : `${daysLeft}d left`}
                            </>
                          ) : (
                            <>
                              Support
                              <ArrowUpRight
                                size={13}
                                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              />
                            </>
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default Homepage;
