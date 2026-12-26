import { PaymentElement, AddressElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { Button, Modal, message as antdMessage } from "antd";
import { FormEvent, useState } from "react";
import { createDonation } from "../../api/donations.api";
import { getApiErrorMessage } from "../../lib/api-error";
import { CampaignType } from "../../types";

function CheckoutForm({
  open = false,
  onClose,
  campaignData,
  message,
  reloadCampaignData,
}: {
  open: boolean;
  onClose: () => void;
  campaignData: CampaignType;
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

      antdMessage.success("Donation successful");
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
      title="COMPLETE YOUR DONATION PAYMENT"
      footer={null}
    >
      <form onSubmit={handleSubmit}>
        <PaymentElement />
        <AddressElement
          options={{
            mode: "billing",
            allowedCountries: ["US"],
          }}
        />
        <div className="flex justify-end gap-5 mt-5">
          <Button onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button type="primary" htmlType="submit" loading={loading}>
            Donate
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default CheckoutForm;
