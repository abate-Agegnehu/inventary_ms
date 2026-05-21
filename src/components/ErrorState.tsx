interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-xl p-4 sm:p-8 text-center">
      <h3 className="text-lg font-semibold text-red-900">Error</h3>
      <p className="text-red-600 mt-1 mb-6">{message}</p>
      <button
        onClick={onRetry}
        className="inline-flex items-center gap-2 text-red-700 font-medium hover:underline"
      >
        Try again
      </button>
    </div>
  );
}
