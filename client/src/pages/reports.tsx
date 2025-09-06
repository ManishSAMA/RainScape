import { ReportForm } from "@/components/reports/report-form";
import { RecentReports } from "@/components/reports/recent-reports";

export default function Reports() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Waterlogging Reports</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Help your community by reporting waterlogged areas and view the latest reports from other users
          </p>
        </div>

        {/* Report Form Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-3">Submit a Report</h2>
            <p className="text-muted-foreground">Your reports help keep everyone safe during monsoon season</p>
          </div>
          <ReportForm />
        </div>

        {/* Recent Reports Section */}
        <div>
          <RecentReports />
        </div>
      </div>
    </div>
  );
}