import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { FileCheck } from "lucide-react";

const Consent = () => {
  const [virtualVisit, setVirtualVisit] = useState(false);
  const [secureMessaging, setSecureMessaging] = useState(false);
  const navigate = useNavigate();

  const allChecked = virtualVisit && secureMessaging;

  

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-lg shadow-lg border-border">
        <CardHeader className="text-center space-y-3">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
            <FileCheck className="w-7 h-7 text-primary" />
          </div>
          <CardTitle className="text-2xl font-semibold text-foreground">
            Consent Required
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Please review and accept the following consents to continue
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <label className="flex items-start gap-3 p-4 rounded-lg border border-border bg-muted/30 cursor-pointer hover:bg-muted/50 transition-colors">
              <Checkbox
                checked={virtualVisit}
                onCheckedChange={(v) => setVirtualVisit(!!v)}
                className="mt-0.5"
              />
              <div>
                <p className="font-medium text-foreground text-sm">
                  Virtual Visit Consent
                </p>
                <p className="text-muted-foreground text-xs mt-1">
                  I consent to receiving healthcare services through virtual
                  visits. I understand that virtual visits are conducted via
                  secure video or audio connections and are not a substitute for
                  in-person care when needed.
                </p>
              </div>
            </label>

            <label className="flex items-start gap-3 p-4 rounded-lg border border-border bg-muted/30 cursor-pointer hover:bg-muted/50 transition-colors">
              <Checkbox
                checked={secureMessaging}
                onCheckedChange={(v) => setSecureMessaging(!!v)}
                className="mt-0.5"
              />
              <div>
                <p className="font-medium text-foreground text-sm">
                  Secure Messaging Consent
                </p>
                <p className="text-muted-foreground text-xs mt-1">
                  I consent to using secure messaging to communicate with my
                  healthcare provider. I understand that messages are encrypted
                  and stored securely, and that messaging is not for
                  emergencies.
                </p>
              </div>
            </label>
          </div>

          <Button
            className="w-full"
            disabled={!allChecked}
            onClick={() => navigate("/dashboard")}
          >
            Continue to Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Consent;
