import { Button, Form, Input, message, Select, Upload, UploadFile } from "antd";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  createCampaign,
  getCampaignById,
  updateCampaign,
} from "../../../../api/campaigns.api";
import PageTitle from "../../../../components/common/page-title";
import { getApiErrorMessage } from "../../../../lib/api-error";
import { uploadFilesToFirebaseAndReturnUrls } from "../../../../lib/uploads";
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
  const navigate = useNavigate();

  const onFinish = async (values: CampaignPayload) => {
    try {
      setLoading(true);
      const newImages = await uploadFilesToFirebaseAndReturnUrls(selectedImageFiles);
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

      navigate(-1);
    } catch (error) {
      message.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const getCampaignData = async () => {
    if (!params.id) {
      return;
    }

    try {
      const response = await getCampaignById(params.id);
      setCampaignData(response.data);
      setUploadedImages(response.data.images || []);
    } catch (error) {
      message.error(getApiErrorMessage(error));
    }
  };

  useEffect(() => {
    if (params.id) {
      getCampaignData();
    }
  }, [params.id]);

  const showForm = !params.id || Boolean(campaignData);

  return (
    <div>
      <PageTitle title={params.id ? "Edit Campaign" : "Create Campaign"} />

      {showForm && (
        <Form
          layout="vertical"
          className="mt-7 flex flex-col gap-5"
          onFinish={onFinish}
          initialValues={campaignData || { isActive: true }}
        >
          <Form.Item name="name" label="Name" required>
            <Input />
          </Form.Item>

          <Form.Item name="description" label="Description" required>
            <Input.TextArea />
          </Form.Item>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Form.Item name="organizer" label="Organizer" required>
              <Input />
            </Form.Item>

            <Form.Item name="targetAmount" label="Target Amount" required>
              <Input />
            </Form.Item>

            <Form.Item name="category" label="Category" required>
              <Select options={CATEGORY_OPTIONS} />
            </Form.Item>

            <Form.Item name="startDate" label="Start Date" required>
              <Input type="date" />
            </Form.Item>

            <Form.Item name="endDate" label="End Date" required>
              <Input type="date" />
            </Form.Item>

            <Form.Item name="isActive" label="Is Active" required>
              <Select>
                <Select.Option value={true}>Yes</Select.Option>
                <Select.Option value={false}>No</Select.Option>
              </Select>
            </Form.Item>
          </div>

          <div className="flex gap-5">
            {uploadedImages.map((image, index) => (
              <div
                key={`${image}-${index}`}
                className="flex flex-col gap-2 border rounded items-center justify-center"
              >
                <img src={image} alt="campaign" className="w-20 h-20 rounded" />
                <span
                  className="text-sm cursor-pointer underline"
                  onClick={() => {
                    setUploadedImages((prev) => prev.filter((_item, i) => i !== index));
                  }}
                >
                  Delete
                </span>
              </div>
            ))}
            <Form.Item name="images" label="Images">
              <Upload
                listType="picture-card"
                accept="image/png,image/jpeg,image/webp,image/gif"
                beforeUpload={(file) => {
                  setSelectedImageFiles((prev) => [...prev, file]);
                  return false;
                }}
                fileList={selectedImageFiles.map((file, index) => {
                  const uploadFile: UploadFile = {
                    uid: `${file.name}-${index}`,
                    name: file.name,
                    status: "done",
                    url: URL.createObjectURL(file),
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
                <span className="text-sm">Upload images</span>
              </Upload>
            </Form.Item>
          </div>

          <div className="flex justify-end gap-5">
            <Button onClick={() => navigate(-1)} disabled={loading}>
              Cancel
            </Button>
            <Button type="primary" htmlType="submit" loading={loading}>
              {params.id ? "Update" : "Create"}
            </Button>
          </div>
        </Form>
      )}
    </div>
  );
}

export default CampaignForm;
