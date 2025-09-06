import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Camera, Send, X } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export function ReportForm() {
  const [location, setLocation] = useState("Current location detected...");
  const [severity, setSeverity] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createReportMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/reports", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/reports"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({
        title: "Report Submitted",
        description: "Your waterlogging report has been submitted successfully.",
      });
      // Reset form
      setLocation("Current location detected...");
      setSeverity("");
      setDescription("");
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to submit report. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!severity) {
      toast({
        title: "Error",
        description: "Please select a severity level.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    const reportData = {
      location,
      latitude: 28.4595 + (Math.random() - 0.5) * 0.1, // Mock coordinates near Gurgaon
      longitude: 77.0266 + (Math.random() - 0.5) * 0.1,
      severity,
      description: description || undefined,
      reporterId: null,
      photoUrl: null,
    };

    createReportMutation.mutate(reportData);
    setIsSubmitting(false);
  };

  const handleCancel = () => {
    setLocation("Current location detected...");
    setSeverity("");
    setDescription("");
  };

  return (
    <Card className="shadow-lg" data-testid="report-form">
      <CardContent className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="location" className="text-sm font-medium text-foreground mb-2">Location</Label>
              <div className="relative">
                <Input
                  id="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter location..."
                  className="pr-10"
                  data-testid="input-location"
                />
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6"
                  data-testid="button-detect-location"
                >
                  <MapPin className="h-4 w-4 text-primary" />
                </Button>
              </div>
            </div>
            
            <div>
              <Label htmlFor="severity" className="text-sm font-medium text-foreground mb-2">Severity Level</Label>
              <Select value={severity} onValueChange={setSeverity}>
                <SelectTrigger data-testid="select-severity">
                  <SelectValue placeholder="Select severity level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="safe">Safe - No issues</SelectItem>
                  <SelectItem value="moderate">Moderate - Knee deep water</SelectItem>
                  <SelectItem value="severe">Severe - Vehicle submerged</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div>
            <Label htmlFor="description" className="text-sm font-medium text-foreground mb-2">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Describe the waterlogging situation..."
              data-testid="textarea-description"
            />
          </div>
          
          <div>
            <Label className="text-sm font-medium text-foreground mb-2">Upload Photo (Optional)</Label>
            <div className="border-2 border-dashed border-input rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer" data-testid="photo-upload-area">
              <Camera className="text-muted-foreground text-2xl mb-2 mx-auto" />
              <p className="text-muted-foreground">Click to upload or drag and drop</p>
              <p className="text-sm text-muted-foreground mt-1">PNG, JPG up to 10MB</p>
            </div>
          </div>
          
          <div className="flex justify-end space-x-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={handleCancel}
              data-testid="button-cancel"
            >
              <X className="mr-2 h-4 w-4" />
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={isSubmitting || createReportMutation.isPending}
              data-testid="button-submit-report"
            >
              <Send className="mr-2 h-4 w-4" />
              {isSubmitting || createReportMutation.isPending ? "Submitting..." : "Submit Report"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
