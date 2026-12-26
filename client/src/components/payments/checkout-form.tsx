import {
  AddressElement,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { Alert, Button, Modal, Spin, message as antdMessage } from "antd";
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
  const [paymentReady, setPaymentReady] = useState(false);
  const [elementError, setElementError] = useState("");
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setLoading(true);

      if (!stripe || !elements) {
        antdMessage.error("Stripe is still loading. Please wait a moment.");
        return;
      }

      if (!paymentReady) {
        antdMessage.error(
          elementError ||
            "The card form did not load. Check that the Stripe publishable key matches the server secret key."
        );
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
        {elementError ? (
          <Alert
            type="error"
            showIcon
            message="Stripe checkout could not load"
            description={elementError}
          />
        ) : null}

        {!paymentReady && !elementError ? (
          <div className="flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl bg-primary-soft/60 border border-primary/10">
            <Spin size="small" />
            <span className="text-xs font-medium text-ink-secondary whitespace-nowrap">
              Loading secure card form...
            </span>
          </div>
        ) : null}

        <div className="flex flex-col gap-5">
          <PaymentElement
            onReady={() => {
              setPaymentReady(true);
              setElementError("");
            }}
            onLoadError={(event) => {
              setPaymentReady(false);
              setElementError(
                event.error?.message ||
                  "The Stripe card form failed to load. Confirm that client and server keys are from the same Stripe account."
              );
            }}
          />
          <AddressElement
            options={{
              mode: "billing",
              allowedCountries: ["IN", "US"],
              defaultValues: {
                address: {
                  country: "IN",
                },
              },
            }}
          />
        </div>

        <div className="flex flex-col-reverse sm:flex-row justify-end gap-2.5 pt-2 border-t border-line">
          <Button onClick={onClose} disabled={loading} className="w-full sm:w-auto">
            Cancel
          </Button>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            disabled={!paymentReady}
            icon={<Lock size={14} />}
            className="w-full sm:w-auto px-6 ef-btn-shine"
          >
            Confirm {formatCurrency(amount)} Donation
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default CheckoutForm;
