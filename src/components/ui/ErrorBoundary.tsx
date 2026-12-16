import { Component, type ErrorInfo, type ReactNode } from 'react';
import { siteConfig } from '../../data/siteConfig';
import { buildGeneralInquiryUrl } from '../../utils/whatsapp';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Terjadi kesalahan tampilan aplikasi:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-ivory px-5 py-12 text-charcoal">
          <div className="w-full max-w-md rounded-xl border border-border-subtle bg-ivory-surface p-6 text-center shadow-sm sm:p-8">
            <p className="text-xs font-semibold text-gold-ink">{siteConfig.brandName}</p>
            <h1 className="mt-2 font-serif text-2xl font-semibold text-charcoal">
              Halaman mengalami kendala muat
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
              Silakan muat ulang halaman ini atau langsung hubungi admin 24 jam kami melalui
              WhatsApp {siteConfig.whatsapp.display}.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-emerald-deep px-5 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-emerald-hover"
              >
                Muat Ulang Halaman
              </button>
              <a
                href={buildGeneralInquiryUrl('Fallback Error')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-border-control bg-ivory px-5 py-2.5 text-sm font-semibold text-emerald-deep transition-colors hover:bg-white"
              >
                Chat WhatsApp Admin
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
