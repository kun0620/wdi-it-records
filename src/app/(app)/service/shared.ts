export type ServiceRow = {
  id: number;
  req_no: string;
  req_date: string;
  req_time: string | null;
  requester: string;
  dept: string | null;
  type: string;
  system: string | null;
  detail: string | null;
  priority: "P1" | "P2" | "P3" | "P4";
  action: string | null;
  status: string;
  close_date: string | null;
  close_time: string | null;
  hours: number | null;
  escalation: string | null;
  esc_ref: string | null;
  updated_at: string;
  asset_id: number | null;
  asset_tag?: string | null;      // from it.service_log_v
};

type CloseFields = { status: string | null; req_date: string; req_time: string | null; close_date: string | null; close_time: string | null };

// Why the close date/time can't be saved, or null when fine. The DB computes hours from these
// and reads a blank close time as 00:00, which would make a same-day job negative.
export function closeError(r: CloseFields): string | null {
  if (r.status === "Closed" && !r.close_date) return "ปิดงานต้องมีวันที่ปิดงาน";
  if (!r.close_date) return null;
  if (r.close_date < r.req_date) return "วันที่ปิดงานต้องไม่ก่อนวันที่แจ้ง";
  if (!r.close_time) return "กรุณากรอกเวลาปิด (ใช้คำนวณชั่วโมงที่ใช้)";
  if (r.close_date === r.req_date && r.req_time && r.close_time.slice(0, 5) < r.req_time.slice(0, 5)) {
    return "เวลาปิดต้องไม่ก่อนเวลาที่แจ้ง";
  }
  return null;
}

export const SERVICE_LISTS = ["status", "priority", "type", "system", "dept", "user", "escalation"];
export const OPEN_STATUSES = ["Open", "In Progress", "Waiting HQ/Vendor"];

export const STATUS_TONE: Record<string, string> = {
  Open: "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-100",
  "In Progress": "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-100",
  "Waiting HQ/Vendor": "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-100",
  Closed: "bg-green-100 text-green-900 dark:bg-green-950 dark:text-green-100",
  Cancelled: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300",
};

export const PRIORITY_TONE: Record<string, string> = {
  P1: "bg-red-600 text-white",
  P2: "bg-amber-500 text-white",
  P3: "bg-blue-600 text-white",
  P4: "bg-gray-400 text-white",
};

// Daily-check item -> Service Log "system" when opening an incident from an NG.
export const CHECK_SYSTEM: Record<string, string> = {
  firewall: "WatchGuard",
  wan: "Network/LAN",
  vpn: "VPN",
  core_switch: "Network/LAN",
  wifi: "Wi-Fi",
  cctv: "Dahua NVR",
  ups: "Other",
};

// Design pill tone per request status.
export const SERVICE_TONE: Record<string, string> = {
  Open: "t-info", "In Progress": "t-warn", "Waiting HQ/Vendor": "t-orange", Closed: "t-ok", Cancelled: "t-grey",
};
