import { Button } from "antd";
import { ArrowLeft, Compass } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BrandMark from "../components/common/brand-mark";

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-canvas flex flex-col items-center justify-center px-4 py-12">
      <div className="ef-card max-w-md w-full p-8 sm:p-10 text-center flex flex-col items-center gap-5 ef-scale-in">
        <BrandMark variant="dark" size="sm" />
        <div className="w-16 h-16 rounded-2xl bg-primary-soft text-primary flex items-center justify-center mt-2 ef-compass-float">
          <Compass size={32} strokeWidth={1.75} />
        </div>
        <div>
          <p className="ef-section-label text-accent mb-2">Error 404</p>
          <h1 className="font-display text-3xl font-semibold text-ink tracking-tight">
            Page not found
          </h1>
          <p className="text-sm text-ink-secondary mt-2 leading-relaxed">
            The page you are looking for may have been moved or no longer exists.
          </p>
        </div>
        <Button
          type="primary"
          size="large"
          icon={<ArrowLeft size={16} />}
          onClick={() => navigate("/")}
          className="mt-1 w-full sm:w-auto px-6 ef-btn-shine"
        >
          Back to Campaigns
        </Button>
      </div>
    </div>
  );
}

export default NotFoundPage;
