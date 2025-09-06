import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Car, Truck, Flame } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

const getIcon = (category: string) => {
  switch (category) {
    case "emergency":
      return Phone;
    case "traffic":
      return Car;
    case "ambulance":
      return Truck;
    case "fire":
      return Flame;
    default:
      return Phone;
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case "emergency":
      return "text-destructive bg-destructive/10";
    case "traffic":
      return "text-blue-600 bg-blue-500/10";
    case "ambulance":
      return "text-green-600 bg-green-500/10";
    case "fire":
      return "text-orange-600 bg-orange-500/10";
    default:
      return "text-primary bg-primary/10";
  }
};

const getButtonColor = (category: string) => {
  switch (category) {
    case "emergency":
      return "bg-destructive hover:bg-destructive/90";
    case "traffic":
      return "bg-blue-600 hover:bg-blue-700";
    case "ambulance":
      return "bg-green-600 hover:bg-green-700";
    case "fire":
      return "bg-orange-600 hover:bg-orange-700";
    default:
      return "bg-primary hover:bg-primary/90";
  }
};

export function EmergencyContacts() {
  const { data: contacts, isLoading } = useQuery({
    queryKey: ["/api/emergency-contacts"],
  });

  const handleCall = (phone: string) => {
    window.open(`tel:${phone}`);
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-muted rounded-full mb-4"></div>
                <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                <div className="h-6 bg-muted rounded w-1/2 mb-2"></div>
                <div className="h-8 bg-muted rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-foreground mb-4">Emergency Services</h2>
        <p className="text-muted-foreground">Quick access to emergency contacts during severe waterlogging incidents</p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {contacts?.map((contact: any) => {
          const Icon = getIcon(contact.category);
          const colorClass = getCategoryColor(contact.category);
          const buttonColorClass = getButtonColor(contact.category);
          
          return (
            <Card key={contact.id} className="text-center hover:shadow-xl transition-shadow" data-testid={`emergency-card-${contact.category}`}>
              <CardContent className="p-6">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${colorClass}`}>
                  <Icon className="text-xl" />
                </div>
                <h3 className="font-semibold text-foreground mb-2" data-testid={`text-service-${contact.category}`}>
                  {contact.name}
                </h3>
                <p className="text-2xl font-bold mb-2" data-testid={`text-phone-${contact.category}`}>
                  {contact.phone}
                </p>
                <Button 
                  className={`w-full text-white ${buttonColorClass}`}
                  onClick={() => handleCall(contact.phone)}
                  data-testid={`button-call-${contact.category}`}
                >
                  Call Now
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
