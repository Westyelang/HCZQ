import type { EmployeeData } from "../components/NameAvatar";
import type { AlertLevel } from "./alertLevelStyles";

export function getEmployeeStatusLabel(status: EmployeeData["status"]) {
  if (status === "pending") return "待处理";
  if (status === "interviewed" || status === "suspended") return "处理中";
  return "已处理";
}

export function getEmployeeAlertLevel(status: EmployeeData["status"]): AlertLevel {
  if (status === "pending") return "high";
  if (status === "interviewed" || status === "suspended") return "medium";
  return "low";
}

export function countByDueStr<
  T extends { dueStr?: string; status?: EmployeeData["status"] },
>(
  items: T[],
  getBucket: (item: T) => "newToday" | "inProgress" | "resolved",
) {
  return items.reduce(
    (acc, item) => {
      acc[getBucket(item)] += 1;
      return acc;
    },
    { newToday: 0, inProgress: 0, resolved: 0 },
  );
}

export const countBusinessAlertStatuses = (
  items: { dueStr: string }[],
) =>
  countByDueStr(items, (item) => {
    if (item.dueStr === "待处理") return "newToday";
    if (item.dueStr === "处理中") return "inProgress";
    return "resolved";
  });

export const countEmployeeStatuses = (items: EmployeeData[]) =>
  countByDueStr(items, (item) => {
    if (item.status === "pending") return "newToday";
    if (item.status === "interviewed" || item.status === "suspended") {
      return "inProgress";
    }
    return "resolved";
  });
