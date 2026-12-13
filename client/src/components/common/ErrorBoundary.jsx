import { Component } from "react";

import {
  AlertTriangle,
  RefreshCw,
} from "lucide-react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error, errorInfo) {
    if (import.meta.env.DEV) {
      console.error(
        "JobFlow rendering error:",
        error,
        errorInfo
      );
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 text-amber-600">
              <AlertTriangle size={30} />
            </div>

            <h1 className="text-2xl font-bold text-slate-900">
              Something went wrong
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              JobFlow encountered an unexpected
              error. Please reload the page to
              continue.
            </p>

            <button
              onClick={() =>
                window.location.reload()
              }
              className="mx-auto mt-6 flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white hover:bg-primary-700"
            >
              <RefreshCw size={18} />
              Reload application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}