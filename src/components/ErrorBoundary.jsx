import { Component } from "react";
import { AlertTriangle, Home } from "lucide-react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="max-w-md mx-auto min-h-screen bg-white shadow-lg relative overflow-x-hidden flex flex-col items-center justify-center p-6">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <AlertTriangle size={36} className="text-red-500" />
          </div>
          <h2 className="text-lg font-bold text-gray-800">
            Terjadi Kesalahan
          </h2>
          <p className="text-sm text-gray-700 mt-2 text-center">
            Halaman ini mengalami kendala. Silakan coba lagi.
          </p>
          <button
            onClick={() => {
              this.setState({ hasError: false, error: null });
              window.location.href = "/";
            }}
            className="mt-6 bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 px-6 rounded-xl transition-all duration-200 cursor-pointer flex items-center gap-2"
          >
            <Home size={18} />
            Kembali ke Beranda
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
