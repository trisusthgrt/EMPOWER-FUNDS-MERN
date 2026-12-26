import { Button } from "antd";
import { useNavigate } from "react-router-dom";

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4">
      <h1 className="text-3xl font-bold text-primary">Page not found</h1>
      <p className="text-sm text-gray-600">The page you are looking for does not exist.</p>
      <Button type="primary" onClick={() => navigate("/")}>
        Back to home
      </Button>
    </div>
  );
}

export default NotFoundPage;
