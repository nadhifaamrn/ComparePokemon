import React from "react";

export class ErrorBoundary extends React.Component<any, any> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <h1 className="inset-0 flex justify-center bg-gray-300
      w-full text-3xl font-semibold">
        Something went wrong</h1>;
    }
    return this.props.children;
  }
}
