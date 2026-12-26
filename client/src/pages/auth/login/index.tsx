import { Button, Form, Input, message } from "antd";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../../api/auth.api";
import { getApiErrorMessage } from "../../../lib/api-error";
import { setToken } from "../../../lib/cookies";
import WelcomeContent from "../common/welcome-content";

function LoginPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values: { email: string; password: string }) => {
    try {
      setLoading(true);
      const response = await loginUser(values);
      setToken(response.data.token);
      message.success("Login successful");
      navigate("/");
    } catch (error) {
      message.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 h-screen">
      <div className="welcome-content bg-primary md:flex justify-center items-center hidden">
        <WelcomeContent />
      </div>
      <div className="form-content flex items-center justify-center">
        <Form className="flex flex-col gap-5 w-96" layout="vertical" onFinish={onFinish}>
          <h1 className="text-2xl font-bold text-primary">Login to your account</h1>
          <hr />
          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, message: "Please input your email!" }]}
          >
            <Input placeholder="Email" />
          </Form.Item>
          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input type="password" placeholder="Password" />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={loading}>
            Login
          </Button>
          <span className="text-sm">
            Don't have an account? <Link to="/register">Register</Link>
          </span>
          <span className="text-sm mt-4">
            Have a vision to make a difference? Empower your cause with us!{" "}
            <a href="mailto:tripathy.sushobhan@gmail.com" className="text-primary font-bold">
              Reach out to us
            </a>{" "}
            and let's create a campaign that changes lives together.
          </span>
        </Form>
      </div>
    </div>
  );
}

export default LoginPage;
