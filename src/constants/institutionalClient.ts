export const CARD_LOADING_STEPS = [
  "正在接入机构客户服务大模型...",
  "正在拉取授信额度与合作业务数据...",
  "正在进行客户分级分析...",
  "正在生成机构服务智能卡片...",
] as const;

export const REPORT_PDF_FILES = {
  spdb: "浦发银行合作报告.pdf",
  cib: "兴业银行合作报告.pdf",
} as const;
