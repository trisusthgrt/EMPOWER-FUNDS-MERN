import { Button, Form, Input, message, Select, Skeleton, Upload, UploadFile } from "antd";
import { ArrowLeft, ImagePlus, Trash2, UploadCloud } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  createCampaign,
  getCampaignById,
  updateCampaign,
} from "../../../../api/campaigns.api";
import CampaignMedia from "../../../../components/common/campaign-media";
import PageTitle from "../../../../components/common/page-title";
import { getApiErrorMessage } from "../../../../lib/api-error";
import { toDateInputValue } from "../../../../lib/format";
import { isVideoFile } from "../../../../lib/media";
import { uploadCampaignFilesAndReturnUrls } from "../../../../lib/uploads";
import { CampaignPayload, CampaignType } from "../../../../types";

const CATEGORY_OPTIONS = [
  { value: "education", label: "Education" },
  { value: "health", label: "Health" },
  { value: "environment", label: "Environment" },
  { value: "animals", label: "Animals" },
  { value: "humanRights", label: "Human Rights" },
  { value: "sports", label: "Sports" },
];

function CampaignForm() {
  const params = useParams();
  const [selectedImageFiles, setSelectedImageFiles] = useState<File[]>([]);
  const [campaignData, setCampaignData] = useState<CampaignType | null>(null);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const navigate = useNavigate();

  const previewUrls = useMemo(
    () => selectedImageFiles.map((file) => URL.createObjectURL(file)),
    [selectedImageFiles]
  );

  useEffect(() => {
    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previewUrls]);

  const onFinish = async (values: CampaignPayload) => {
    try {
      setLoading(true);
      const newImages = await uploadCampaignFilesAndReturnUrls(selectedImageFiles);
      const payload: CampaignPayload = {
        ...values,
        images: [...uploadedImages, ...newImages],
      };

      if (!params.id) {
        await createCampaign(payload);
        message.success("Campaign created successfully");
      } else {
        await updateCampaign(params.id, payload);
        message.success("Campaign updated successfully");
      }

      navigate("/admin/campaigns");
    } catch (error) {
      message.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const getCampaignData = useCallback(async () => {
    if (!params.id) {
      return;
    }

    try {
      setFetching(true);
      const response = await getCampaignById(params.id);
      setCampaignData(response.data);
      setUploadedImages(response.data.images || []);
    } catch (error) {
      message.error(getApiErrorMessage(error));
    } finally {
      setFetching(false);
    }
  }, [params.id]);

  useEffect(() => {
    if (params.id) {
      getCampaignData();
    }
  }, [params.id, getCampaignData]);

  const showForm = !params.id || Boolean(campaignData);

  const initialValues = campaignData
    ? {
        ...campaignData,
        startDate: toDateInputValue(campaignData.startDate),
        endDate: toDateInputValue(campaignData.endDate),
      }
    : { isActive: true };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-6">
      <div>
        <Button
          icon={<ArrowLeft size={16} />}
          onClick={() => navigate("/admin/campaigns")}
        >
          Back to Campaigns
        </Button>
      </div>

      <PageTitle
        eyebrow="Admin Workspace"
        title={params.id ? "Edit Campaign" : "Create Campaign"}
        subtitle={
          params.id
            ? "Update campaign details, schedule, funding target, or gallery images."
            : "Launch a new fundraiser with clear storytelling and compelling visuals."
        }
      />

      {fetching && !showForm && (
        <div className="ef-card p-6 sm:p-8">
          <Skeleton active paragraph={{ rows: 8 }} />
        </div>
      )}

      {showForm && (
        <Form
          layout="vertical"
          className="flex flex-col gap-6"
          onFinish={onFinish}
          initialValues={initialValues}
          requiredMark="optional"
        >
          {/* Basic Details Card */}
          <div className="ef-card p-5 sm:p-7 flex flex-col gap-5">
            <div>
              <h2 className="font-display text-lg font-semibold text-ink">
                Basic Details
              </h2>
              <p className="text-xs text-ink-muted mt-0.5">
                Help donors immediately understand the cause you are championing.
              </p>
            </div>

            <Form.Item
              name="name"
              label="Campaign Title"
              rules={[{ required: true, message: "Please enter a campaign title" }]}
            >
              <Input placeholder="e.g., Clean Drinking Water for Rural Schools" />
            </Form.Item>

            <Form.Item
              name="description"
              label="Campaign Story"
              rules={[{ required: true, message: "Please provide a campaign description" }]}
            >
              <Input.TextArea
                rows={5}
                placeholder="Share the mission, how funds will be used, and the impact every donation creates..."
              />
            </Form.Item>
          </div>

          {/* Settings Card */}
          <div className="ef-card p-5 sm:p-7 flex flex-col gap-5">
            <div>
              <h2 className="font-display text-lg font-semibold text-ink">
                Goal, Category & Schedule
              </h2>
              <p className="text-xs text-ink-muted mt-0.5">
                Configure funding parameters and campaign visibility.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              <Form.Item
                name="organizer"
                label="Organizer"
                rules={[{ required: true, message: "Organizer name is required" }]}
              >
                <Input placeholder="Organization or lead name" />
              </Form.Item>

              <Form.Item
                name="targetAmount"
                label="Target Amount (USD)"
                rules={[{ required: true, message: "Target amount is required" }]}
              >
                <Input type="number" min={1} prefix="$" placeholder="10000" />
              </Form.Item>

              <Form.Item
                name="category"
                label="Category"
                rules={[{ required: true, message: "Please select a category" }]}
              >
                <Select options={CATEGORY_OPTIONS} placeholder="Choose category" />
              </Form.Item>

              <Form.Item
                name="startDate"
                label="Start Date"
                rules={[{ required: true, message: "Start date is required" }]}
              >
                <Input type="date" />
              </Form.Item>

              <Form.Item
                name="endDate"
                label="End Date"
                rules={[{ required: true, message: "End date is required" }]}
              >
                <Input type="date" />
              </Form.Item>

              <Form.Item
                name="isActive"
                label="Visibility Status"
                rules={[{ required: true, message: "Select status" }]}
              >
                <Select>
                  <Select.Option value={true}>Active (Visible to donors)</Select.Option>
                  <Select.Option value={false}>Inactive (Hidden)</Select.Option>
                </Select>
              </Form.Item>
            </div>
          </div>

          {/* Media Gallery Card */}
          <div className="ef-card p-5 sm:p-7 flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                <ImagePlus size={18} />
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold text-ink leading-tight">
                  Campaign Photos & Videos
                </h2>
                <p className="text-xs text-ink-muted mt-0.5">
                  Upload photos or videos for free on this server. The first file is used as the cover.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {uploadedImages.map((image, index) => (
                <div
                  key={`${image}-${index}`}
                  className="group relative w-28 h-28 rounded-xl overflow-hidden border border-line bg-canvas"
                >
                  <CampaignMedia
                    src={image}
                    alt={`Campaign media ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    aria-label="Remove image"
                    onClick={() => {
                      setUploadedImages((prev) => prev.filter((_item, i) => i !== index));
                    }}
                    className="absolute inset-0 bg-black/50 text-white opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1 text-xs font-semibold cursor-pointer"
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <Form.Item name="images" className="ef-upload">
              <Upload
                listType="picture-card"
                accept="image/png,image/jpeg,image/webp,image/gif,video/mp4,video/webm,video/quicktime"
                beforeUpload={(file) => {
                  setSelectedImageFiles((prev) => [...prev, file]);
                  return false;
                }}
                fileList={selectedImageFiles.map((file, index) => {
                  const uploadFile: UploadFile = {
                    uid: `${file.name}-${index}`,
                    name: file.name,
                    status: "done",
                    url: previewUrls[index],
                    type: file.type,
                    thumbUrl: isVideoFile(file) ? undefined : previewUrls[index],
                  };
                  return uploadFile;
                })}
                onRemove={(file) => {
                  setSelectedImageFiles((prev) =>
                    prev.filter((item, index) => `${item.name}-${index}` !== file.uid)
                  );
                }}
                multiple
              >
                <div className="flex flex-col items-center justify-center gap-1.5 text-ink-secondary px-2">
                  <UploadCloud size={20} className="text-primary" />
                  <span className="text-xs font-semibold">Upload</span>
                </div>
              </Upload>
            </Form.Item>
          </div>

          {/* Actions */}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pb-4">
            <Button
              size="large"
              onClick={() => navigate("/admin/campaigns")}
              disabled={loading}
              className="w-full sm:w-auto px-6"
            >
              Cancel
            </Button>
            <Button
              type="primary"
              size="large"
              htmlType="submit"
              loading={loading}
              className="w-full sm:w-auto px-8"
            >
              {params.id ? "Save Changes" : "Publish Campaign"}
            </Button>
          </div>
        </Form>
      )}
    </div>
  );
}

export default CampaignForm;
