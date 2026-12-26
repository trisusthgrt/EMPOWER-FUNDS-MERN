import { Button, Form, Input, message } from "antd";
import { ArrowRight, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../../api/auth.api";
import BrandMark from "../../../components/common/brand-mark";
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
      message.success("Welcome back to EmpowerFunds");
      navigate("/");
    } catch (error) {
      message.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden grid grid-cols-1 lg:grid-cols-12 bg-canvas">
      {/* Desktop Showcase */}
      <div className="hidden lg:block lg:col-span-6 xl:col-span-7 lg:h-screen">
        <WelcomeContent />
      </div>

      {/* Form Column */}
      <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-between min-h-screen lg:min-h-0 lg:h-screen lg:overflow-hidden">
        {/* Mobile Brand Banner */}
        <div className="lg:hidden bg-primary text-white px-6 py-6 relative overflow-hidden">
          <div className="ef-grid-pattern absolute inset-0 opacity-40 pointer-events-none" />
          <div className="relative z-10 flex flex-col gap-2.5">
            <BrandMark variant="light" size="md" />
            <p className="text-sm text-white/80 max-w-sm leading-relaxed">
              Happiness doesn’t result from what we get, but from what we give.
            </p>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center px-5 py-6 sm:px-8 lg:py-4">
          <div className="w-full max-w-[400px] ef-scale-in">
            <div className="mb-5">
              <p className="ef-section-label text-accent mb-1.5">Welcome Back</p>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink tracking-tight leading-tight">
                Sign in to your account
              </h1>
              <p className="text-sm text-ink-secondary mt-1.5">
                Continue supporting meaningful campaigns and tracking your impact.
              </p>
            </div>

            <div className="ef-card p-5 sm:p-6">
              <Form
                className="flex flex-col gap-3.5"
                layout="vertical"
                onFinish={onFinish}
                requiredMark={false}
              >
                <Form.Item
                  label="Email address"
                  name="email"
                  rules={[
                    { required: true, message: "Please enter your email address" },
                    { type: "email", message: "Please enter a valid email address" },
                  ]}
                >
                  <Input
                    prefix={<Mail size={16} className="text-ink-muted mr-1" />}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </Form.Item>

                <Form.Item
                  label="Password"
                  name="password"
                  rules={[{ required: true, message: "Please enter your password" }]}
                >
                  <Input.Password
                    prefix={<Lock size={16} className="text-ink-muted mr-1" />}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                  />
                </Form.Item>

                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  loading={loading}
                  icon={!loading ? <ArrowRight size={16} /> : undefined}
                  iconPosition="end"
                  block
                  className="mt-1.5 ef-btn-shine"
                >
                  Sign In
                </Button>
              </Form>

              <div className="mt-5 pt-4 border-t border-line text-center">
                <p className="text-sm text-ink-secondary">
                  Don’t have an account?{" "}
                  <Link
                    to="/register"
                    className="font-semibold text-primary hover:text-accent transition-colors"
                  >
                    Create one now
                  </Link>
                </p>
              </div>
            </div>

            {/* Organizer Outreach */}
            <div className="mt-4 p-3.5 rounded-2xl bg-primary-soft/70 border border-primary/10 text-xs text-ink-secondary leading-relaxed flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-surface text-primary flex items-center justify-center shrink-0 border border-line">
                <Mail size={15} />
              </div>
              <p>
                Have a vision to make a difference? Empower your cause with us —{" "}
                <a
                  href="mailto:tripathy.sushobhan@gmail.com"
                  className="font-semibold text-primary underline underline-offset-2 hover:text-accent transition-colors"
                >
                  reach out to our team
                </a>{" "}
                to launch a campaign together.
              </p>
            </div>
          </div>
        </div>

        <div className="px-6 py-3 text-center text-[11px] text-ink-muted shrink-0">
          EmpowerFunds · Secure philanthropic fundraising
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
