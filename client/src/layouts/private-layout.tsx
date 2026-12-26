import { Mail, ShieldCheck } from "lucide-react";
import { Link, Outlet, useLocation } from "react-router-dom";
import BrandMark from "../components/common/brand-mark";
import ScrollProgress from "../components/common/scroll-progress";
import Header from "./header";

function PrivateLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <ScrollProgress />
      <Header />
      <main
        key={location.pathname}
        className="flex-1 ef-page-container py-6 sm:py-8 lg:py-10 ef-page-enter"
      >
        <Outlet />
      </main>
      <footer className="border-t border-line bg-surface/70 mt-10">
        <div className="ef-page-container py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <Link to="/" className="group">
              <BrandMark variant="dark" size="sm" />
            </Link>
            <span className="hidden sm:inline text-line-strong">|</span>
            <p className="text-xs text-ink-muted">
              Transparent community fundraising, built for real impact.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-ink-secondary">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-primary" />
              Stripe-secured checkout
            </span>
            <a
              href="mailto:tripathy.sushobhan@gmail.com"
              className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <Mail size={14} />
              Contact support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default PrivateLayout;
