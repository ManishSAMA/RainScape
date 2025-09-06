import { Cloud, Users, TrendingUp, Smartphone, Globe, Phone, MapPin, MessageCircle, AlertTriangle } from "lucide-react";
import { InteractiveMap } from "@/components/map/interactive-map";
import { ReportForm } from "@/components/reports/report-form";
import { RecentReports } from "@/components/reports/recent-reports";
import { AIChatbot } from "@/components/chat/ai-chatbot";
import { EmergencyContacts } from "@/components/emergency/emergency-contacts";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";

export default function Home() {
  const { data: stats } = useQuery({
    queryKey: ["/api/stats"],
  });

  const { data: weather } = useQuery({
    queryKey: ["/api/weather"],
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-card shadow-sm border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Cloud className="text-white text-sm" />
              </div>
              <span className="font-bold text-xl text-primary">RainScape</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#map" className="text-muted-foreground hover:text-primary transition-colors">Live Map</a>
              <a href="#features" className="text-muted-foreground hover:text-primary transition-colors">Features</a>
              <a href="#reports" className="text-muted-foreground hover:text-primary transition-colors">Reports</a>
              <a href="#emergency" className="text-muted-foreground hover:text-primary transition-colors">Emergency</a>
            </div>
            <Button data-testid="button-get-started">
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-blue-50 to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Navigate Safely Through
              <span className="text-primary"> Monsoon Season</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Real-time waterlogging monitoring and routing platform that helps you avoid flooded roads and find safe paths during heavy rains.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" data-testid="button-view-map">
                <MapPin className="mr-2 h-4 w-4" />
                View Live Map
              </Button>
              <Button size="lg" variant="secondary" data-testid="button-report-waterlogging">
                <AlertTriangle className="mr-2 h-4 w-4" />
                Report Waterlogging
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Live Status Bar */}
      <section className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap justify-center gap-8 text-sm">
            <div className="flex items-center space-x-2">
              <StatusIndicator status="safe" />
              <span className="font-medium" data-testid="text-safe-routes">
                {stats?.safeRoutes || 0} Safe Routes
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <StatusIndicator status="moderate" />
              <span className="font-medium" data-testid="text-moderate-warnings">
                {stats?.moderateWarnings || 0} Moderate Warnings
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <StatusIndicator status="severe" />
              <span className="font-medium" data-testid="text-severe-alerts">
                {stats?.severeAlerts || 0} Severe Alerts
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-accent animate-pulse" />
              <span data-testid="text-last-updated">
                Updated {stats?.lastUpdated ? new Date(stats.lastUpdated).toLocaleTimeString() : 'recently'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section id="map" className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Live Waterlogging Map</h2>
            <p className="text-muted-foreground">Real-time visualization of waterlogging conditions across the city</p>
          </div>
          <InteractiveMap weather={weather} />
        </div>
      </section>

      {/* Quick Report Section */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Report Waterlogging</h2>
            <p className="text-muted-foreground">Help your community by reporting waterlogged areas in real-time</p>
          </div>
          <ReportForm />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Smart Features</h2>
            <p className="text-muted-foreground">Advanced technology to keep you safe during monsoon season</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="text-primary text-xl" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Real-time Monitoring</h3>
                <p className="text-muted-foreground mb-4">Continuous tracking of waterlogging levels across the city using multiple data sources and community reports.</p>
                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="text-sm font-medium mb-1">Current Status</div>
                  <div className="flex items-center space-x-2">
                    <StatusIndicator status="safe" size="sm" />
                    <span className="text-sm">89% Roads Clear</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <MessageCircle className="text-accent text-xl" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">AI-Powered Routing</h3>
                <p className="text-muted-foreground mb-4">Smart algorithms analyze weather patterns, traffic, and waterlogging data to suggest optimal routes.</p>
                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="text-sm font-medium mb-1">Route Optimization</div>
                  <div className="text-sm text-muted-foreground">Saves avg. 15 mins per trip</div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="text-secondary text-xl" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Community Reporting</h3>
                <p className="text-muted-foreground mb-4">Crowd-sourced reports with verification system ensure accurate and up-to-date waterlogging information.</p>
                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="text-sm font-medium mb-1">Active Users</div>
                  <div className="text-sm text-muted-foreground" data-testid="text-active-users">
                    {stats?.activeUsers?.toLocaleString() || '2,847'} reporters online
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center mb-4">
                  <Cloud className="text-yellow-600 text-xl" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Weather Integration</h3>
                <p className="text-muted-foreground mb-4">Live weather data and rainfall predictions help anticipate waterlogging before it occurs.</p>
                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="text-sm font-medium mb-1">Forecast Accuracy</div>
                  <div className="text-sm text-muted-foreground">94% prediction rate</div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center mb-4">
                  <Phone className="text-destructive text-xl" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Emergency Services</h3>
                <p className="text-muted-foreground mb-4">Direct integration with emergency services for rapid response during severe waterlogging incidents.</p>
                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="text-sm font-medium mb-1">Response Time</div>
                  <div className="text-sm text-muted-foreground">Avg. 8 minutes</div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="text-purple-600 text-xl" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Offline Support</h3>
                <p className="text-muted-foreground mb-4">Progressive Web App technology ensures access to critical information even with poor connectivity.</p>
                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="text-sm font-medium mb-1">PWA Enabled</div>
                  <div className="text-sm text-muted-foreground">Works offline</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Recent Reports Section */}
      <section id="reports" className="py-16 bg-background">
        <RecentReports />
      </section>

      {/* Emergency Services Section */}
      <section id="emergency" className="py-16 bg-destructive/5">
        <EmergencyContacts />
      </section>

      {/* AI Chatbot Section */}
      <section className="py-16 bg-background">
        <AIChatbot />
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Navigate Safely?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of commuters who trust RainScape to keep them safe during monsoon season. Download now and never get stuck in waterlogged roads again.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" data-testid="button-download-app">
              <Smartphone className="mr-2 h-4 w-4" />
              Download Mobile App
            </Button>
            <Button size="lg" variant="outline" className="bg-white/20 text-white border-white/30 hover:bg-white/30" data-testid="button-web-version">
              <Globe className="mr-2 h-4 w-4" />
              Use Web Version
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                  <Cloud className="text-white text-sm" />
                </div>
                <span className="font-bold text-xl">RainScape</span>
              </div>
              <p className="text-muted-foreground mb-4">Real-time waterlogging monitoring and routing platform for safer monsoon travel.</p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Features</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#map" className="hover:text-background transition-colors">Live Map</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Report Waterlogging</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Route Planning</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Weather Alerts</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-background transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Contact Us</a></li>
                <li><a href="#emergency" className="hover:text-background transition-colors">Emergency Contacts</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Community Guidelines</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-background transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Data Usage</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Open Source</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-muted pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm mb-4 md:mb-0">
              © 2024 RainScape. All rights reserved. Built with ❤️ for safer monsoon travel.
            </p>
            <p className="text-muted-foreground text-sm">
              Open Source • Community Driven • Privacy First
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Action Button */}
      <Button 
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg hover:shadow-xl animate-bounce" 
        size="icon"
        data-testid="button-floating-report"
      >
        <AlertTriangle className="h-6 w-6" />
      </Button>
    </div>
  );
}
