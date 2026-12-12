import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertCircle, Home, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error('Unhandled UI error caught by ErrorBoundary:', error, info);
    }
  }

  private handleReturnHome = () => {
    if (typeof window !== 'undefined') {
      window.location.assign('/');
      return;
    }
    this.setState({ hasError: false });
  };

  private handleReload = () => {
    if (typeof window !== 'undefined') {
      window.location.reload();
      return;
    }
    this.setState({ hasError: false });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const isEnglish =
      typeof document !== 'undefined' &&
      document.documentElement.lang === 'en';

    return (
      <div
        dir={isEnglish ? 'ltr' : 'rtl'}
        className="min-h-screen bg-[#F4F1E8] text-[#292A26] flex items-center justify-center p-4 sm:p-6"
      >
        <div
          role="alert"
          className="max-w-[560px] w-full rounded-[8px] bg-[#FBF9F4] border border-[#D5CEC0] p-6 sm:p-8 shadow-[0_2px_6px_rgba(41,42,38,0.05)] space-y-5"
        >
          <div className="space-y-1.5">
            <p
              dir="ltr"
              className="tds-font-mono text-[12px] font-semibold tracking-[0.06em] text-[#94432E] uppercase text-start"
            >
              THE DIGITAL SOCIETY · RECOVERY NOTICE
            </p>
            <h1 className="tds-font-display text-[26px] sm:text-[30px] font-semibold leading-[1.25] text-[#292A26]">
              {isEnglish
                ? 'Something interrupted this view'
                : 'حدث خلل غير متوقع أثناء عرض الصفحة'}
            </h1>
          </div>

          <div className="rounded-[4px] bg-[#F5E7E2] border border-[#D9B7AC] text-[#A43C32] p-4 flex items-start gap-3">
            <AlertCircle
              size={18}
              strokeWidth={1.75}
              aria-hidden="true"
              className="shrink-0 mt-0.5"
            />
            <div className="space-y-1.5 text-[14px] leading-[1.6]">
              <p className="font-medium">
                {isEnglish
                  ? 'An unexpected runtime issue prevented the current simulation panel from rendering.'
                  : 'تعذّر استكمال عرض هذه التجربة بسبب خطأ برمجي مؤقت داخل المتصفح.'}
              </p>
              <p className="text-[13px] opacity-90">
                {isEnglish
                  ? 'You can safely return to the Homepage or reload the platform.'
                  : 'يمكنك العودة بأمان إلى الصفحة الرئيسية أو إعادة تحميل المنصة.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={this.handleReturnHome}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[4px] bg-[#94432E] hover:bg-[#7F3929] active:bg-[#6E3023] text-[#FFFCF6] text-[15px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878]"
            >
              <Home size={17} strokeWidth={1.75} aria-hidden="true" />
              <span>
                {isEnglish ? 'Return to Homepage' : 'العودة إلى الصفحة الرئيسية'}
              </span>
            </button>

            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-[4px] border border-[#5E6C52] text-[#5E6C52] hover:bg-[#E2E8DA] text-[15px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878]"
            >
              <RotateCcw size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>{isEnglish ? 'Reload' : 'إعادة التحميل'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }
}
