import { Elements } from "@stripe/react-stripe-js";
import {
  Button,
  Input,
  InputNumber,
  Progress,
  message as antdMessage,
} from "antd";
import { useState } from "react";
import { createPaymentIntent } from "../../api/payments.api";
import { stripePromise } from "../../config/stripe";
import { getApiErrorMessage } from "../../lib/api-error";
import { CampaignType } from "../../types";
import CheckoutForm from "../payments/checkout-form";

function DonationsCard({
  campaignData,
  reloadCampaignData,
}: {
  campaignData: CampaignType;
  reloadCampaignData: () => void;
}) {
  const [amount, setAmount] = useState(1);
  const [message, setMessage] = useState("");
  const [clientSecretToken, setClientSecretToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);

  const getClientSecretToken = async () => {
    try {
      setLoading(true);
      if (!stripePromise) {
        antdMessage.error("Stripe is not configured");
        return;
      }
      const response = await createPaymentIntent(amount);
      setClientSecretToken(response.data.clientSecret);
      setShowCheckoutForm(true);
    } catch (error) {
      antdMessage.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-5 border border-solid border-gray-300">
      <div className="px-2 pb-2">
        <Progress
          percent={Number(
            ((campaignData.collectedAmount / campaignData.targetAmount) * 100).toFixed(2)
          )}
        />
        <h1 className="text-sm text-black mt-1">
          $ {campaignData.collectedAmount} raised of ${" "}
          {campaignData.targetAmount}
        </h1>

        <div className="flex flex-col mt-7">
          <label className="text-sm text-gray-600">Amount</label>
          <InputNumber
            className="w-full"
            value={amount}
            onChange={(value) => setAmount(value || 1)}
            min={1}
          />
        </div>

        <div className="flex flex-col mt-5">
          <label className="text-sm text-gray-600">Message</label>
          <Input.TextArea
            className="w-full"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Optional message"
          />
        </div>

        <Button
          type="primary"
          block
          className="mt-7"
          onClick={getClientSecretToken}
          loading={loading}
          disabled={!campaignData.isActive}
        >
          Donate
        </Button>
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
            message={message}
            reloadCampaignData={() => {
              reloadCampaignData();
              setMessage("");
              setAmount(1);
            }}
          />
        </Elements>
      )}
    </div>
  );
}

export default DonationsCard;
