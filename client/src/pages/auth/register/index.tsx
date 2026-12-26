import { Button, Form, Input, message } from "antd";
import { ArrowRight, Lock, Mail, UserRound } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../../../api/auth.api";
import BrandMark from "../../../components/common/brand-mark";
import { getApiErrorMessage } from "../../../lib/api-error";
import WelcomeContent from "../common/welcome-content";

function RegisterPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (values: { name: string; email: string; password: string }) => {
    try {
      setLoading(true);
      await registerUser(values);
      message.success("Account created! Please sign in to continue.");
      navigate("/login");
    } catch (error) {
      message.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-canvas">
      {/* Desktop Showcase */}
      <div className="hidden lg:block lg:col-span-6 xl:col-span-7">
        <WelcomeContent />
      </div>

      {/* Form Column */}
      <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-between min-h-screen">
        {/* Mobile Brand Banner */}
        <div className="lg:hidden bg-primary text-white px-6 py-7 relative overflow-hidden">
          <div className="ef-grid-pattern absolute inset-0 opacity-40 pointer-events-none" />
          <div className="relative z-10 flex flex-col gap-3">
            <BrandMark variant="light" size="md" />
            <p className="text-sm text-white/80 max-w-sm leading-relaxed">
              Join a community turning generosity into measurable change.
            </p>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center px-5 py-10 sm:px-10">
          <div className="w-full max-w-[420px]">
            <div className="mb-8">
              <p className="ef-section-label text-accent mb-2">Get Started</p>
              <h1 className="font-display text-3xl sm:text-[34px] font-semibold text-ink tracking-tight leading-tight">
                Create your account
              </h1>
              <p className="text-sm text-ink-secondary mt-2">
                Start discovering causes and making secure contributions in seconds.
              </p>
            </div>

            <div className="ef-card p-6 sm:p-7">
              <Form
                className="flex flex-col gap-4"
                layout="vertical"
                onFinish={onSubmit}
                requiredMark={false}
              >
                <Form.Item
                  label="Full name"
                  name="name"
                  rules={[{ required: true, message: "Please enter your full name" }]}
                >
                  <Input
                    prefix={<UserRound size={16} className="text-ink-muted mr-1" />}
                    placeholder="Alex Morgan"
                    autoComplete="name"
                  />
                </Form.Item>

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
                  rules={[
                    { required: true, message: "Please create a password" },
                    { min: 6, message: "Password should be at least 6 characters" },
                  ]}
                >
                  <Input.Password
                    prefix={<Lock size={16} className="text-ink-muted mr-1" />}
                    placeholder="Create a strong password"
                    autoComplete="new-password"
                  />
                </Form.Item>

                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  loading={loading}
                  block
                  className="mt-2"
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    Create Account
                    {!loading && <ArrowRight size={16} />}
                  </span>
                </Button>
              </Form>

              <div className="mt-6 pt-5 border-t border-line text-center">
                <p className="text-sm text-ink-secondary">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-semibold text-primary hover:text-accent transition-colors"
                  >
                    Sign in
                  </Link>
                </p>
              </div>
            </div>

            {/* Organizer Outreach */}
            <div className="mt-6 p-4 rounded-2xl bg-primary-soft/70 border border-primary/10 text-xs text-ink-secondary leading-relaxed flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-surface text-primary flex items-center justify-center shrink-0 border border-line">
                <Mail size={15} />
              </div>
              <p>
                Want to launch your own campaign?{" "}
                <a
                  href="mailto:tripathy.sushobhan@gmail.com"
                  className="font-semibold text-primary underline underline-offset-2 hover:text-accent transition-colors"
                >
                  Reach out to us
                </a>{" "}
                and let’s build something that changes lives together.
              </p>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 text-center text-xs text-ink-muted">
          EmpowerFunds · Secure philanthropic fundraising
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
