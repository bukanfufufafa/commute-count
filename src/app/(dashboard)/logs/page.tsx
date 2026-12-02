import LogsView from "@/app/_components/logs/logs-view";
import PageBreadcrumb from "@/components/page-breadcrumb";

export default function LogPage() {
  return (
    <div className="space-y-4">
      <PageBreadcrumb
        items={[
          {
            title: "Dashboard",
            href: "/",
          },
          {
            title: "Daily Commute Log",
            href: "/logs",
          },
        ]}
      />
      <LogsView />
    </div>
  );
}
