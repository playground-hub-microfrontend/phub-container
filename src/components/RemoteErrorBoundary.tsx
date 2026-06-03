import { Component, type ErrorInfo, type ReactNode } from 'react';

type RemoteErrorBoundaryProps = {
  children: ReactNode;
  resetKey: string;
};

type RemoteErrorBoundaryState = {
  error: Error | null;
};

export default class RemoteErrorBoundary extends Component<
  RemoteErrorBoundaryProps,
  RemoteErrorBoundaryState
> {
  state: RemoteErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): RemoteErrorBoundaryState {
    return { error };
  }

  componentDidUpdate(previousProps: RemoteErrorBoundaryProps) {
    if (previousProps.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null });
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Remote failed to render', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-6 text-rose-950 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-100">
          <h2 className="text-lg font-bold">Remote module unavailable</h2>
          <p className="mt-2 text-sm">
            Start the matching remote dev server, then reload this view.
          </p>
          <pre className="mt-4 overflow-auto rounded-md bg-white p-3 text-xs text-rose-800 dark:bg-slate-950 dark:text-rose-200">
            {this.state.error.message}
          </pre>
        </div>
      );
    }

    return this.props.children;
  }
}
