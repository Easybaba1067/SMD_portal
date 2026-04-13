import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, Video, VideoOff, Mic, MicOff, PhoneOff, Monitor } from "lucide-react";

type CallState = "waiting" | "in-call";

const VideoCall = () => {
  const navigate = useNavigate();
  const [callState, setCallState] = useState<CallState>("waiting");
  const [videoOn, setVideoOn] = useState(true);
  const [micOn, setMicOn] = useState(true);

  if (callState === "waiting") {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <header className="border-b border-border bg-card px-4 py-3 flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")}><ArrowLeft className="w-5 h-5" /></Button>
          <p className="font-medium text-foreground text-sm">Video Appointment</p>
        </header>
        <div className="flex-1 flex items-center justify-center px-4">
          <Card className="w-full max-w-md text-center shadow-lg border-border">
            <CardHeader className="space-y-3">
              <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Video className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-xl text-foreground">Waiting Room</CardTitle>
              <CardDescription className="text-muted-foreground">Your provider will admit you shortly.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-center gap-3">
                <Button variant={videoOn ? "secondary" : "destructive"} size="icon" onClick={() => setVideoOn(!videoOn)}>
                  {videoOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                </Button>
                <Button variant={micOn ? "secondary" : "destructive"} size="icon" onClick={() => setMicOn(!micOn)}>
                  {micOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                </Button>
              </div>
              <Button className="w-full" onClick={() => setCallState("in-call")}>Join Call (Demo)</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-foreground flex flex-col">
      <div className="flex-1 relative flex items-center justify-center">
        <div className="text-primary-foreground text-center">
          <Monitor className="w-16 h-16 mx-auto mb-3 opacity-40" />
          <p className="text-lg font-medium opacity-60">Video call in progress</p>
          <p className="text-sm opacity-40">Demo placeholder</p>
        </div>
        <div className="absolute bottom-4 right-4 w-36 h-24 rounded-xl bg-muted/20 border border-border/30 flex items-center justify-center">
          <p className="text-primary-foreground/40 text-xs">You</p>
        </div>
      </div>
      <div className="bg-card border-t border-border py-4 px-4">
        <div className="flex justify-center gap-3">
          <Button variant={micOn ? "secondary" : "destructive"} size="icon" className="rounded-full w-12 h-12" onClick={() => setMicOn(!micOn)}>
            {micOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
          </Button>
          <Button variant={videoOn ? "secondary" : "destructive"} size="icon" className="rounded-full w-12 h-12" onClick={() => setVideoOn(!videoOn)}>
            {videoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
          </Button>
          <Button variant="destructive" size="icon" className="rounded-full w-12 h-12" onClick={() => { setCallState("waiting"); navigate("/dashboard"); }}>
            <PhoneOff className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VideoCall;
