import { toast } from "react-toastify";

export const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase())
    .slice(0, 2)
    .join("");
};

export const formatRupiah = (value: number) => {
  return value.toLocaleString("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  });
};

export const formatNumberWithDots = (value: number): string => {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};

export const parseYMD = (s?: string | null) => {
  if (!s) return null;
  const [y, m, d] = s.split("-").map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
};

export const formatYMD = (dt: Date) => {
  const y = dt.getFullYear();
  const m = `${dt.getMonth() + 1}`.padStart(2, "0");
  const d = `${dt.getDate()}`.padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const MAX_FILE_BYTES = 0.3 * 1024 * 1024;
export const validateFile = (files: FileList | null): File | null => {
  if (!files || files.length === 0) {
    toast.info("Silakan pilih Image terlebih dahulu.");
    return null;
  }
  if (files.length > 1) {
    toast.info("Maksimal 1 file saja.");
    return null;
  }
  const file = files[0];

  if (file.type !== "application/jpg" && file.type !== "application/jpeg") {
    toast.info("Format Image harus JPG atau JPEG.");
    return null;
  }
  if (file.size > MAX_FILE_BYTES) {
    toast.info("Ukuran file maksimal 300 KB.");
    return null;
  }
  return file;
};

export function toFormData(payload: Record<string, any>) {
  const fd = new FormData();
  Object.entries(payload).forEach(([k, v]) => {
    if (v === undefined || v === null) return;
    if (v instanceof Blob) {
      fd.append(k, v as Blob);
      return;
    }
    if (typeof v === "boolean" || typeof v === "number") {
      fd.append(k, String(v));
      return;
    }
    fd.append(k, v);
  });
  return fd;
}

export const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));
