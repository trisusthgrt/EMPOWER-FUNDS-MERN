import { Button, Modal, message as antdMessage } from "antd";
import { HeartHandshake, Lock } from "lucide-react";
import { useState } from "react";
import { createDonation } from "../../api/donations.api";
import { getApiErrorMessage } from "../../lib/api-error";
import { formatCurrency } from "../../lib/format";
import { CampaignType } from "../../types";

function LocalCheckoutForm({
  open = false,
  onClose,
  campaignData,
  amount,
  message,
  paymentId,
  reloadCampaignData,
}: {
  open: boolean;
  onClose: () => void;
  campaignData: CampaignType;
  amount: number;
  message: string;
  paymentId: string;
  reloadCampaignData: () => void;
}) {
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    try {
      setLoading(true);
      await createDonation({
        campaign: campaignData._id,
        message,
        paymentId,
      });
      antdMessage.success("Thank you! Your donation was successful.");
      onClose();
      reloadCampaignData();
    } catch (error) {
      antdMessage.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      onCancel={onClose}
      open={open}
      centered
      width={520}
      title={
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
            <HeartHandshake size={18} />
          </div>
          <div>
            <p className="text-base font-bold text-ink leading-tight">
              Complete your donation
            </p>
            <p className="text-xs font-medium text-ink-muted flex items-center gap-1 mt-0.5">
              <Lock size={11} />
              Free local test checkout
            </p>
          </div>
        </div>
      }
      footer={null}
    >
      <div className="mb-5 p-3.5 rounded-xl bg-canvas border border-line flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="ef-section-label">Supporting</p>
          <p className="text-sm font-semibold text-ink truncate mt-0.5">
            {campaignData.name}
          </p>
        </div>
        <div className="text-right shrink-0">
          <p className="ef-section-label">Amount</p>
          <p className="font-display text-xl font-semibold text-primary tabular-nums mt-0.5">
            {formatCurrency(amount)}
          </p>
        </div>
      </div>

      <p className="text-sm text-ink-secondary mb-5">
        Stripe keys are not set on this server, so this donation is recorded
        locally for testing. No card will be charged.
      </p>

      <div className="flex flex-col-reverse sm:flex-row justify-end gap-2.5 pt-2 border-t border-line">
        <Button onClick={onClose} disabled={loading} className="w-full sm:w-auto">
          Cancel
        </Button>
        <Button
          type="primary"
          loading={loading}
          icon={<Lock size={14} />}
          className="w-full sm:w-auto px-6"
          onClick={handleConfirm}
        >
          Confirm {formatCurrency(amount)} Donation
        </Button>
      </div>
    </Modal>
  );
}

export default LocalCheckoutForm;
