import {
  AddressElement,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { Button, Modal, message as antdMessage } from "antd";
import { HeartHandshake, Lock } from "lucide-react";
import { FormEvent, useState } from "react";
import { createDonation } from "../../api/donations.api";
import { getApiErrorMessage } from "../../lib/api-error";
import { formatCurrency } from "../../lib/format";
import { CampaignType } from "../../types";

function CheckoutForm({
  open = false,
  onClose,
  campaignData,
  amount,
  message,
  reloadCampaignData,
}: {
  open: boolean;
  onClose: () => void;
  campaignData: CampaignType;
  amount: number;
  message: string;
  reloadCampaignData: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setLoading(true);

      if (!stripe || !elements) {
        return;
      }

      const result = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/campaign/${campaignData._id}`,
        },
        redirect: "if_required",
      });

      if (result.error) {
        antdMessage.error(result.error.message);
        return;
      }

      if (!result.paymentIntent?.id) {
        antdMessage.error("Payment could not be confirmed");
        return;
      }

      await createDonation({
        campaign: campaignData._id,
        message,
        paymentId: result.paymentIntent.id,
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
              Secure Stripe Checkout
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

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <PaymentElement />
        <AddressElement
          options={{
            mode: "billing",
            allowedCountries: ["US"],
          }}
        />
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-2.5 pt-2 border-t border-line">
          <Button onClick={onClose} disabled={loading} className="w-full sm:w-auto">
            Cancel
          </Button>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            icon={<Lock size={14} />}
            className="w-full sm:w-auto px-6"
          >
            Confirm {formatCurrency(amount)} Donation
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default CheckoutForm;
