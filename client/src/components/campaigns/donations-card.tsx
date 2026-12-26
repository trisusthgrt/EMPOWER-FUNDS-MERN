import { Elements } from "@stripe/react-stripe-js";
import {
  Button,
  Input,
  InputNumber,
  Progress,
  message as antdMessage,
} from "antd";
import {
  CheckCircle2,
  HeartHandshake,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { createPaymentIntent } from "../../api/payments.api";
import { stripePromise } from "../../config/stripe";
import { getApiErrorMessage } from "../../lib/api-error";
import { formatCurrency, getProgressPercent } from "../../lib/format";
import { CampaignType } from "../../types";
import AnimatedNumber from "../common/animated-number";
import CheckoutForm from "../payments/checkout-form";
import LocalCheckoutForm from "../payments/local-checkout-form";

const PRESET_AMOUNTS = [10, 25, 50, 100, 250];

function DonationsCard({
  campaignData,
  reloadCampaignData,
}: {
  campaignData: CampaignType;
  reloadCampaignData: () => void;
}) {
  const [amount, setAmount] = useState(25);
  const [message, setMessage] = useState("");
  const [clientSecretToken, setClientSecretToken] = useState("");
  const [localPaymentId, setLocalPaymentId] = useState("");
  const [loading, setLoading] = useState(false);
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);

  const percent = getProgressPercent(
    campaignData.collectedAmount,
    campaignData.targetAmount
  );
  const isFunded = percent >= 100;
  const remaining = Math.max(
    0,
    (campaignData.targetAmount || 0) - (campaignData.collectedAmount || 0)
  );

  const getClientSecretToken = async () => {
    if (!amount || amount < 1) {
      antdMessage.warning("Please enter an amount of at least $1");
      return;
    }

    try {
      setLoading(true);
      const response = await createPaymentIntent(amount);
      if (response.data.mode === "local") {
        setLocalPaymentId(response.data.paymentId);
        setShowCheckoutForm(true);
        return;
      }
      if (!stripePromise) {
        antdMessage.error("Stripe is not configured");
        return;
      }
      setClientSecretToken(response.data.clientSecret);
      setShowCheckoutForm(true);
    } catch (error) {
      antdMessage.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ef-card p-5 sm:p-6">
      {/* Progress Summary */}
      <div className="pb-5 border-b border-line">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-display text-3xl font-semibold text-ink tabular-nums leading-none">
              <AnimatedNumber
                value={campaignData.collectedAmount}
                formatter={(v) => formatCurrency(Math.round(v))}
              />
            </p>
            <p className="text-xs text-ink-secondary mt-1.5 tabular-nums">
              raised of{" "}
              <span className="font-semibold text-ink">
                {formatCurrency(campaignData.targetAmount)}
              </span>{" "}
              goal
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold tabular-nums shrink-0 ${
              isFunded
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-primary-soft text-primary border border-primary/15"
            }`}
          >
            {isFunded && <CheckCircle2 size={13} />}
            <AnimatedNumber
              value={percent}
              duration={750}
              formatter={(v) => `${Number(v.toFixed(1))}%`}
            />
          </span>
        </div>

        <div className="mt-4">
          <Progress
            percent={percent}
            showInfo={false}
            strokeColor={isFunded ? "#15803D" : "#0F3D3E"}
            strokeWidth={10}
          />
          <p className="text-xs text-ink-muted mt-2 tabular-nums">
            {isFunded
              ? "This campaign has surpassed its initial funding goal."
              : `${formatCurrency(remaining)} still needed to reach the goal.`}
          </p>
        </div>
      </div>

      {/* Donation Form */}
      <div className="pt-5 flex flex-col gap-4">
        <div>
          <label className="text-xs font-semibold text-ink-secondary block mb-2.5">
            Select an amount
          </label>
          <div className="grid grid-cols-5 gap-2">
            {PRESET_AMOUNTS.map((preset) => {
              const selected = amount === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  disabled={!campaignData.isActive}
                  onClick={() => setAmount(preset)}
                  className={`py-2 rounded-xl text-xs font-bold tabular-nums border transition-all duration-150 cursor-pointer active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
                    selected
                      ? "bg-primary text-white border-primary shadow-sm -translate-y-px"
                      : "bg-canvas/70 text-ink border-line hover:border-primary/40 hover:bg-primary-soft/50"
                  }`}
                >
                  ${preset}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-ink-secondary">
            Custom amount (USD)
          </label>
          <InputNumber
            className="w-full"
            prefix="$"
            value={amount}
            onChange={(value) => setAmount(value || 1)}
            min={1}
            precision={0}
            disabled={!campaignData.isActive}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-ink-secondary">
            Words of encouragement{" "}
            <span className="font-normal text-ink-muted">(optional)</span>
          </label>
          <Input.TextArea
            rows={3}
            className="w-full"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share why this cause matters to you..."
            disabled={!campaignData.isActive}
            maxLength={280}
          />
        </div>

        <Button
          type="primary"
          size="large"
          block
          icon={<HeartHandshake size={18} />}
          onClick={getClientSecretToken}
          loading={loading}
          disabled={!campaignData.isActive}
          className="mt-1 ef-btn-shine"
        >
          {campaignData.isActive
            ? `Donate ${formatCurrency(amount || 0)}`
            : "Campaign Closed"}
        </Button>

        <div className="flex items-center justify-center gap-4 pt-1 text-[11px] text-ink-muted">
          <span className="inline-flex items-center gap-1">
            <Lock size={12} className="text-primary" />
            Encrypted
          </span>
          <span className="inline-flex items-center gap-1">
            <ShieldCheck size={12} className="text-primary" />
            Secure checkout
          </span>
        </div>
      </div>

      {clientSecretToken && stripePromise && (
        <Elements stripe={stripePromise} options={{ clientSecret: clientSecretToken }}>
          <CheckoutForm
            open={showCheckoutForm}
            onClose={() => {
              setClientSecretToken("");
              setShowCheckoutForm(false);
            }}
            campaignData={campaignData}
            amount={amount}
            message={message}
            reloadCampaignData={() => {
              reloadCampaignData();
              setMessage("");
              setAmount(25);
            }}
          />
        </Elements>
      )}

      {localPaymentId && (
        <LocalCheckoutForm
          open={showCheckoutForm}
          onClose={() => {
            setLocalPaymentId("");
            setShowCheckoutForm(false);
          }}
          campaignData={campaignData}
          amount={amount}
          message={message}
          paymentId={localPaymentId}
          reloadCampaignData={() => {
            reloadCampaignData();
            setMessage("");
            setAmount(25);
          }}
        />
      )}
    </div>
  );
}

export default DonationsCard;
