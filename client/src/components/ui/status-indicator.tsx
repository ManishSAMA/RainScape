import { cn } from "@/lib/utils";

interface StatusIndicatorProps {
  status: "safe" | "moderate" | "severe";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function StatusIndicator({ status, size = "md", className }: StatusIndicatorProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "safe":
        return "bg-secondary"; // Green
      case "moderate":
        return "bg-yellow-500"; // Yellow
      case "severe":
        return "bg-destructive"; // Red
      default:
        return "bg-muted";
    }
  };

  const getSizeClass = (size: string) => {
    switch (size) {
      case "sm":
        return "w-3 h-3";
      case "md":
        return "w-4 h-4";
      case "lg":
        return "w-6 h-6";
      default:
        return "w-4 h-4";
    }
  };

  return (
    <div 
      className={cn(
        "rounded-full border-2 border-white shadow-sm",
        getStatusColor(status),
        getSizeClass(size),
        className
      )}
      data-testid={`status-indicator-${status}`}
    />
  );
}
