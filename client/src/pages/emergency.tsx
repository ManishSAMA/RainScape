import { EmergencyContacts } from "@/components/emergency/emergency-contacts";

export default function Emergency() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Emergency Services</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Quick access to emergency contacts during severe waterlogging incidents and other emergencies
          </p>
        </div>

        {/* Emergency Safety Tips */}
        <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-6 mb-12">
          <h2 className="text-xl font-bold text-destructive mb-4">⚠️ Waterlogging Safety Tips</h2>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <h3 className="font-semibold mb-2">During Heavy Rain:</h3>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Avoid walking through flood water</li>
                <li>• Turn around if road is flooded</li>
                <li>• Stay away from electrical equipment</li>
                <li>• Keep emergency contacts handy</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">If Trapped:</h3>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Call emergency services immediately</li>
                <li>• Move to higher ground if possible</li>
                <li>• Don't attempt to drive through water</li>
                <li>• Signal for help if needed</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Emergency Contacts */}
        <EmergencyContacts />
      </div>
    </div>
  );
}