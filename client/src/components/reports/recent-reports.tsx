import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User, ThumbsUp, Eye, ArrowRight } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export function RecentReports() {
  const { data: reports, isLoading } = useQuery({
    queryKey: ["/api/reports"],
  });

  const queryClient = useQueryClient();

  const upvoteMutation = useMutation({
    mutationFn: async (reportId: string) => {
      const report = reports?.find((r: any) => r.id === reportId);
      if (report) {
        const response = await apiRequest("PATCH", `/api/reports/${reportId}`, {
          upvotes: (report.upvotes || 0) + 1,
        });
        return response.json();
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/reports"] });
    },
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "severe":
        return "destructive";
      case "moderate":
        return "default";
      case "safe":
        return "secondary";
      default:
        return "default";
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)} hours ago`;
    return `${Math.floor(diffMins / 1440)} days ago`;
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-4 bg-muted rounded w-3/4 mb-4"></div>
                <div className="h-3 bg-muted rounded w-1/2 mb-2"></div>
                <div className="h-3 bg-muted rounded w-full"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-4">Recent Reports</h2>
          <p className="text-muted-foreground">Latest waterlogging reports from the community</p>
        </div>
        <Button variant="link" className="text-primary hover:text-primary/80 font-medium" data-testid="button-view-all-reports">
          View All Reports <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports?.slice(0, 6).map((report: any) => (
          <Card key={report.id} className="hover:shadow-lg transition-shadow" data-testid={`report-card-${report.id}`}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="text-primary text-sm" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground" data-testid={`text-reporter-${report.id}`}>
                      {report.reporterId ? "Verified Reporter" : "Anonymous User"}
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid={`text-time-${report.id}`}>
                      {formatTimeAgo(report.createdAt)}
                    </div>
                  </div>
                </div>
                <Badge variant={getSeverityColor(report.severity)} data-testid={`badge-severity-${report.id}`}>
                  {report.severity.charAt(0).toUpperCase() + report.severity.slice(1)}
                </Badge>
              </div>
              <div className="mb-3">
                <div className="font-medium text-foreground mb-1" data-testid={`text-location-${report.id}`}>
                  {report.location}
                </div>
                <p className="text-sm text-muted-foreground" data-testid={`text-description-${report.id}`}>
                  {report.description || "No description provided"}
                </p>
              </div>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center space-x-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto p-0 text-muted-foreground hover:text-primary"
                    onClick={() => upvoteMutation.mutate(report.id)}
                    disabled={upvoteMutation.isPending}
                    data-testid={`button-upvote-${report.id}`}
                  >
                    <ThumbsUp className="mr-1 h-3 w-3" />
                    {report.upvotes || 0}
                  </Button>
                  <span data-testid={`text-views-${report.id}`}>
                    <Eye className="mr-1 h-3 w-3 inline" />
                    {report.views || 0}
                  </span>
                </div>
                <span data-testid={`text-verification-${report.id}`}>
                  {report.isVerified ? "Verified" : "Pending"}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
