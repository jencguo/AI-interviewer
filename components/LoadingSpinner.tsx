"use client";

export default function LoadingSpinner({ message = "Generating..." }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-4">
      <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
      <p className="text-sm text-gray-500 animate-pulse">{message}</p>
    </div>
  );
}
