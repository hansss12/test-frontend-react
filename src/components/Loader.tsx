import React from "react";

export const FullPageLoader: React.FC<{ visible: boolean; text?: string }> = ({
  visible,
  text = "Mengambil data...",
}) => {
  if (!visible) return null;
  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm"
      aria-busy="true"
      aria-live="assertive"
      role="alert"
    >
      <div className="flex flex-col items-center gap-3 rounded-2xl bg-white p-6 shadow-xl">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-gray-700" />
        <p className="text-sm font-medium text-gray-700">{text}</p>
      </div>
    </div>
  );
};
