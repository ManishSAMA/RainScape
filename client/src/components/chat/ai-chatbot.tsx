import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, Send } from "lucide-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface ChatMessage {
  id: string;
  message: string;
  response?: string;
  timestamp: string;
  isBot: boolean;
}

export function AIChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      message: "Hi! I'm your RainScape assistant. I can help you with route planning, waterlogging reports, and emergency contacts. How can I assist you today?",
      timestamp: new Date().toISOString(),
      isBot: true,
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessageMutation = useMutation({
    mutationFn: async (message: string) => {
      const response = await apiRequest("POST", "/api/chat", {
        message,
        userId: null,
      });
      return response.json();
    },
    onSuccess: (data) => {
      // Add user message
      const userMessage: ChatMessage = {
        id: `user-${Date.now()}`,
        message: inputMessage,
        timestamp: new Date().toISOString(),
        isBot: false,
      };

      // Add bot response
      const botMessage: ChatMessage = {
        id: data.id,
        message: data.response || "I'm sorry, I couldn't process that request.",
        timestamp: data.timestamp,
        isBot: true,
      };

      setMessages(prev => [...prev, userMessage, botMessage]);
      setInputMessage("");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;
    
    sendMessageMutation.mutate(inputMessage);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-foreground mb-4">AI Assistant</h2>
        <p className="text-muted-foreground">Get instant help with route planning and waterlogging queries</p>
      </div>
      
      <Card className="shadow-lg overflow-hidden" data-testid="chat-container">
        {/* Chat Header */}
        <div className="bg-primary text-primary-foreground p-4 flex items-center space-x-3" data-testid="chat-header">
          <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
            <MessageCircle className="text-primary-foreground" />
          </div>
          <div>
            <div className="font-semibold">RainScape Assistant</div>
            <div className="text-sm opacity-90">Online • Ready to help</div>
          </div>
        </div>
        
        {/* Chat Messages */}
        <div className="h-80 overflow-y-auto p-4 space-y-4" data-testid="chat-messages">
          {messages.map((message) => (
            <div 
              key={message.id} 
              className={`flex items-start space-x-3 ${message.isBot ? '' : 'justify-end'}`}
              data-testid={`message-${message.id}`}
            >
              {message.isBot && (
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="text-primary text-sm" />
                </div>
              )}
              <div className={`rounded-lg p-3 max-w-xs ${
                message.isBot 
                  ? 'bg-muted' 
                  : 'bg-primary text-primary-foreground'
              }`}>
                <p className="text-sm" data-testid={`message-text-${message.id}`}>
                  {message.message}
                </p>
              </div>
            </div>
          ))}
          {sendMessageMutation.isPending && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <MessageCircle className="text-primary text-sm" />
              </div>
              <div className="bg-muted rounded-lg p-3 max-w-xs">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        {/* Chat Input */}
        <div className="border-t border-border p-4" data-testid="chat-input-area">
          <form onSubmit={handleSubmit} className="flex space-x-3">
            <Input
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type your message..."
              disabled={sendMessageMutation.isPending}
              data-testid="input-chat-message"
            />
            <Button 
              type="submit" 
              disabled={!inputMessage.trim() || sendMessageMutation.isPending}
              data-testid="button-send-message"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
