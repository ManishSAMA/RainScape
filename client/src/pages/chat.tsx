import { AIChatbot } from "@/components/chat/ai-chatbot";

export default function Chat() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">AI Assistant</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get instant help with route planning, waterlogging queries, and emergency assistance
          </p>
        </div>

        {/* AI Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="text-center p-6 bg-card rounded-lg border">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <span className="text-primary text-2xl">🗺️</span>
            </div>
            <h3 className="font-semibold mb-2">Route Planning</h3>
            <p className="text-sm text-muted-foreground">Get optimal routes avoiding waterlogged areas</p>
          </div>
          
          <div className="text-center p-6 bg-card rounded-lg border">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <span className="text-accent text-2xl">🌧️</span>
            </div>
            <h3 className="font-semibold mb-2">Weather Updates</h3>
            <p className="text-sm text-muted-foreground">Real-time weather information and alerts</p>
          </div>
          
          <div className="text-center p-6 bg-card rounded-lg border">
            <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <span className="text-destructive text-2xl">🚨</span>
            </div>
            <h3 className="font-semibold mb-2">Emergency Help</h3>
            <p className="text-sm text-muted-foreground">Quick access to emergency services</p>
          </div>
        </div>

        {/* Chatbot */}
        <AIChatbot />
      </div>
    </div>
  );
}