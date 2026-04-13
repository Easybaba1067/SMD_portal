import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Calendar, FileText, BarChart3, Settings, LogOut } from "lucide-react";

const tiles = [
  { title: "Clients", description: "Manage client profiles & records", icon: Users, count: 24 },
  { title: "Appointments", description: "View & schedule sessions", icon: Calendar, count: 8 },
  { title: "Intake Reviews", description: "Pending intake submissions", icon: FileText, count: 3 },
  { title: "Reports", description: "Analytics & session summaries", icon: BarChart3, count: null },
  { title: "Settings", description: "Portal configuration", icon: Settings, count: null },
];

const recentClients = [
  { name: "Maria Santos", status: "Active", lastSeen: "Today" },
  { name: "David Chen", status: "Active", lastSeen: "Yesterday" },
  { name: "Amara Obi", status: "Pending Intake", lastSeen: "Mar 18" },
  { name: "Liam Park", status: "Active", lastSeen: "Mar 17" },
];

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="border-b border-border bg-card">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-foreground">Admin Portal</h1>
            <p className="text-sm text-muted-foreground">Peace Bridge Platform</p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate("/login")} className="gap-2 text-muted-foreground">
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tiles.map((tile) => (
            <Card
              key={tile.title}
              className="cursor-pointer hover:shadow-md hover:border-primary/30 transition-all duration-200"
            >
              <CardContent className="flex items-center gap-4 p-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <tile.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{tile.title}</p>
                  <p className="text-sm text-muted-foreground">{tile.description}</p>
                </div>
                {tile.count !== null && (
                  <span className="text-2xl font-semibold text-primary">{tile.count}</span>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Clients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-border">
              {recentClients.map((client) => (
                <div key={client.name} className="flex items-center justify-between py-3">
                  <div>
                    <p className="font-medium text-foreground">{client.name}</p>
                    <p className="text-sm text-muted-foreground">{client.status}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{client.lastSeen}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default AdminDashboard;
