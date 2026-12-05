import type { CrawlJob, CrawlJobAgentStatus } from "@/types";

type CrawlJobStatus = CrawlJob["status"];

export function getStatusColor(status: CrawlJobStatus): string {
  switch (status) {
    case "running":
      return "bg-fill-secondary";
    case "paused":
      return "bg-fill-info";
    case "completed":
      return "bg-fill-success";
    case "failed":
      return "bg-fill-danger";
    case "cancelled":
      return "bg-fill-warn";
    default:
      return "bg-fill-neutral";
  }
}

export function getAgentDotClass(status: CrawlJobStatus): string {
  if (status === "completed") return "bg-fill-success";
  if (status === "failed") return "bg-fill-danger";
  if (status === "cancelled") return "bg-fill-warn";
  if (status === "running") return "bg-fill-secondary";
  if (status === "paused") return "bg-fill-info";
  return "bg-fill-neutral";
}

export function getAgentDotClassFromAgentStatus(
  status: CrawlJobAgentStatus,
): string {
  if (status === "completed") return "bg-fill-success";
  if (status === "running") return "bg-fill-secondary";
  if (status === "paused") return "bg-fill-info";
  if (status === "stopped") return "bg-fill-danger";
  return "bg-fill-neutral";
}

export function getProgressPercent(job: CrawlJob): number {
  if (job.discoveredUrls === 0) return 0;
  return Math.round((job.crawledUrls / job.discoveredUrls) * 100);
}
