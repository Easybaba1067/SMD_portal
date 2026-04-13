import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ClipboardList, MessageSquare, Video, Receipt } from "lucide-react";

const tiles = [
  { title: "Intake Form", description: "Complete your initial assessment", icon: ClipboardList, path: "/intake" },
  { title: "Secure Messaging", description: "Chat with your care team", icon: MessageSquare, path: "/messaging" },
  { title: "Video Call", description: "Join a virtual appointment", icon: Video, path: "/video" },
  { title: "Invoices", description: "View billing & payment info", icon: Receipt, path: "/invoices" },
];

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <h1 className="text-xl font-semibold text-foreground">Client Portal</h1>
          <p className="text-sm text-muted-foreground">Welcome back</p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <h2 className="text-lg font-medium text-foreground mb-6">What would you like to do?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {tiles.map((tile) => (
            <Card
              key={tile.path}
              className="cursor-pointer hover:shadow-md hover:border-primary/30 transition-all duration-200 border-border"
              onClick={() => navigate(tile.path)}
            >
              <CardContent className="flex items-center gap-4 p-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <tile.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{tile.title}</p>
                  <p className="text-sm text-muted-foreground">{tile.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
