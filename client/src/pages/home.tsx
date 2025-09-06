import { Cloud, Users, TrendingUp, Smartphone, Globe, Phone, MapPin, MessageCircle, AlertTriangle } from "lucide-react";
import { InteractiveMap } from "@/components/map/interactive-map";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";

export default function Home() {
  const { data: stats } = useQuery({
    queryKey: ["/api/stats"],
  });

  const { data: weather } = useQuery({
    queryKey: ["/api/weather"],
  });

  return (
    <div className="min-h-screen bg-background">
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
              <Link href="/demo">
                <Button size="lg" data-testid="button-view-demo">
                  <MapPin className="mr-2 h-4 w-4" />
                  Try Demo
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="lg" variant="secondary" data-testid="button-sign-up">
                  <AlertTriangle className="mr-2 h-4 w-4" />
                  Sign Up Free
                </Button>
              </Link>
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

      {/* Features Section */}
      <section id="features" className="py-16 bg-background">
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
            <Link href="/signup">
              <Button size="lg" variant="secondary" data-testid="button-get-started">
                <Smartphone className="mr-2 h-4 w-4" />
                Get Started Free
              </Button>
            </Link>
            <Link href="/demo">
              <Button size="lg" variant="outline" className="bg-white/20 text-white border-white/30 hover:bg-white/30" data-testid="button-try-demo">
                <Globe className="mr-2 h-4 w-4" />
                Try Demo
              </Button>
            </Link>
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
                <li><Link href="/demo"><a className="hover:text-background transition-colors">Live Map</a></Link></li>
                <li><Link href="/demo"><a className="hover:text-background transition-colors">Report Waterlogging</a></Link></li>
                <li><Link href="/demo"><a className="hover:text-background transition-colors">Route Planning</a></Link></li>
                <li><Link href="/demo"><a className="hover:text-background transition-colors">Weather Alerts</a></Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-background transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Contact Us</a></li>
                <li><Link href="/demo"><a className="hover:text-background transition-colors">Emergency Contacts</a></Link></li>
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
    </div>
  );
}