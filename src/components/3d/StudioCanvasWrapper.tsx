import React, { Component, Suspense } from "react";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export const StudioCanvasWrapper = ({
  children,
  fallback,
}: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) => {
  const defaultFallback = (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-12 h-12 rounded-full border border-primary/40 border-t-primary animate-spin" />
    </div>
  );

  return (
    <WebGLErrorBoundary fallback={fallback ?? defaultFallback}>
      <Suspense fallback={fallback ?? defaultFallback}>{children}</Suspense>
    </WebGLErrorBoundary>
  );
};

export default StudioCanvasWrapper;
