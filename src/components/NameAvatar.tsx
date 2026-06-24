import React from "react";

export type EmployeeRisk = "High" | "Medium" | "Low";

export interface EmployeeData {
  id: string;
  status: "pending" | "interviewed" | "suspended" | "resolved";
  riskRating: EmployeeRisk;
  teamLabel: string;
  category: string;
  title: string;
  department: string;
  name: string;
  desc: string;
  timeStr?: string;
  history?: any[];
  role?: string;
  isAutopilot?: boolean;
  timeline?: {
    phase: string;
    content: string;
    status: "completed" | "current" | "pending";
  }[];
}

export const initialEmployees: EmployeeData[] = [
  {
    id: "1",
    status: "pending",
    riskRating: "Medium",
    teamLabel: "投",
    category: "投行",
    title: "员工高频餐费报销",
    department: "投行一部",
    name: "XXX",
    desc: "投行一部XXX6月用餐报销超过部门平均数50%，XXX已提交相关说明情况，请审阅。",
    timeStr: "刚刚",
  },
  {
    id: "2",
    status: "interviewed",
    riskRating: "Medium",
    teamLabel: "固",
    category: "固收",
    title: "员工高频超标报销",
    department: "固定收益部",
    name: "XXX",
    desc: "固定收益部XXX二季度超标次数超过80%，XXX已提交相关说明情况，请审阅。",
    timeStr: "2小时前",
  },
  {
    id: "3",
    status: "resolved",
    riskRating: "High",
    teamLabel: "分",
    category: "分支机构",
    title: "关联交易行为异常",
    department: "某营业部",
    name: "XXX",
    desc: "某营业部6月2日报销装修款15万元，承建方甲装修公司法人与员工XXX疑有关联，已请负责人及合规团队核实跟进。",
    timeStr: "昨天",
  },
];

export const NameAvatar = ({
  teamLabel,
  riskRating,
  sizeClass = "w-10 h-10",
  roundedClass = "rounded-lg",
}: {
  teamLabel: string;
  riskRating: EmployeeRisk;
  sizeClass?: string;
  roundedClass?: string;
}) => {
  const bgColor =
    riskRating === "High"
      ? "bg-red-500"
      : riskRating === "Medium"
        ? "bg-amber-500"
        : "bg-blue-500";

  return (
    <div
      className={`${sizeClass} ${roundedClass} ${bgColor} text-white flex items-center justify-center font-bold text-lg`}
    >
      {teamLabel}
    </div>
  );
};
