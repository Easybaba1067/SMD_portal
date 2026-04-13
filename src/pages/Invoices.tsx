import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Receipt, DollarSign } from "lucide-react";

const sampleInvoices = [
  { id: "INV-001", date: "Mar 10, 2026", amount: "$150.00", status: "paid" as const },
  { id: "INV-002", date: "Mar 3, 2026", amount: "$150.00", status: "pending" as const },
  { id: "INV-003", date: "Feb 24, 2026", amount: "$200.00", status: "paid" as const },
];

const Invoices = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card px-4 py-3 flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <p className="font-medium text-foreground text-sm">Invoices</p>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        {/* E-transfer instructions */}
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="flex items-start gap-4 p-5">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <DollarSign className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground text-sm">Payment via e-Transfer</p>
              <p className="text-muted-foreground text-xs mt-1">
                Send your Interac e-Transfer to <span className="font-medium text-foreground">payments@clinic.com</span>.
                Please include your invoice number in the message field. Payments are typically confirmed within 24 hours.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Invoice list */}
        <div className="space-y-3">
          {sampleInvoices.map((inv) => (
            <Card key={inv.id} className="border-border">
              <CardContent className="flex items-center justify-between p-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    <Receipt className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">{inv.id}</p>
                    <p className="text-xs text-muted-foreground">{inv.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <p className="font-semibold text-foreground">{inv.amount}</p>
                  <Badge
                    variant={inv.status === "paid" ? "secondary" : "outline"}
                    className={inv.status === "paid" ? "bg-success/10 text-success border-success/20" : "border-warning/40 text-warning"}
                  >
                    {inv.status === "paid" ? "Paid" : "Pending"}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Invoices;
