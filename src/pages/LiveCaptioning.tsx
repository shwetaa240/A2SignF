// src/pages/LiveCaptioning.tsx

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HelpPopover from "@/components/HelpPopover";
import LanguageSelector from "@/components/LanguageSelector";
import ModeToggle, { type DisplayMode } from "@/components/ModeToggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import {
  Mic,
  MicOff,
  Upload,
  Wifi,
  WifiOff,
  Settings,
  Play,
  Pause,
  User,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const LiveCaptioning = () => {
  const { toast } = useToast();
  const [isListening, setIsListening] = useState(false);
  const [language, setLanguage] = useState("en");
  const [displayMode, setDisplayMode] = useState<DisplayMode>("both");
  const [captionSpeed, setCaptionSpeed] = useState([1]);
  const [isOnline, setIsOnline] = useState(true);
  const [showSimplified, setShowSimplified] = useState(false);

  // Mock caption data
  const mockCaptions = [
    { id: 1, text: "Welcome to Clario's real-time captioning service", timestamp: "00:00:01" },
    { id: 2, text: "This is a demonstration of how captions appear in real-time", timestamp: "00:00:05" },
    { id: 3, text: "You can switch between languages and display modes easily", timestamp: "00:00:10" },
  ];

  const mockSimplifiedCaptions = [
    { id: 1, text: "Welcome to Clario", timestamp: "00:00:01" },
    { id: 2, text: "This shows how captions work", timestamp: "00:00:05" },
    { id: 3, text: "You can change language and view", timestamp: "00:00:10" },
  ];

  const toggleListening = () => {
    setIsListening(!isListening);
    toast({
      title: isListening ? "Stopped Listening" : "Started Listening",
      description: isListening
        ? "Audio capture has been stopped"
        : "Now capturing audio for real-time captions",
    });
  };

  const handleFileUpload = () => {
    toast({
      title: "File Upload",
      description: "Audio/video file upload feature coming soon!",
    });
  };

  const currentCaptions = showSimplified ? mockSimplifiedCaptions : mockCaptions;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Controls */}
        <div className="mb-8 space-y-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">Live Captioning</h1>
              <p className="text-muted-foreground">
                Real-time speech-to-text with AI simplification and ISL avatar
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <LanguageSelector value={language} onValueChange={setLanguage} />
              <ModeToggle mode={displayMode} onModeChange={setDisplayMode} />
              <Badge
                variant={isOnline ? "default" : "destructive"}
                className="flex items-center gap-2 px-3 py-1"
              >
                {isOnline ? <Wifi className="h-4 w-4" /> : <WifiOff className="h-4 w-4" />}
                {isOnline ? "Online" : "Offline Mode"}
              </Badge>
            </div>
          </div>

          {/* Control Bar */}
          <Card className="rounded-2xl border-2">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row items-center gap-4">
                
                {/* ✅ THIS IS THE CORRECTED BUTTON */}
                <Button
                  variant={isListening ? "destructive" : "hero"}
                  size="lg"
                  onClick={toggleListening}
                  className="gap-2 btn-glare-effect btn-hero-shimmer"
                >
                  {isListening ? (
                    <MicOff className="h-5 w-5" />
                  ) : (
                    <Mic className="h-5 w-5" />
                  )}
                  
                  {isListening ? "Stop Listening" : "Start Listening"}

                  <span className="glare" />
                </Button>
                {/* END OF FIX */}

                <Button variant="outline" size="lg" onClick={handleFileUpload} className="gap-2">
                  <Upload className="h-5 w-5" />
                  Upload Audio/Video
                </Button>

                <div className="flex-1 flex items-center gap-4 min-w-0">
                  <span className="text-sm font-medium whitespace-nowrap">Caption Speed:</span>
                  <Slider
                    value={captionSpeed}
                    onValueChange={setCaptionSpeed}
                    min={0.5}
                    max={2}
                    step={0.1}
                    className="flex-1"
                  />
                  <span className="text-sm text-muted-foreground">{captionSpeed[0]}x</span>
                </div>

                <Button variant="outline" size="icon">
                  <Settings className="h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Area */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Video/Audio Input Area */}
          {(displayMode === "text" || displayMode === "both") && (
            <Card className="lg:col-span-2 rounded-2xl border-2">
              <CardContent className="p-6">
                <div className="aspect-video bg-muted rounded-xl flex items-center justify-center mb-6 relative overflow-hidden">
                  {isListening ? (
                    <div className="flex flex-col items-center gap-4">
                      <div className="relative">
                        <div className="h-24 w-24 rounded-full bg-primary/20 animate-pulse"></div>
                        <Mic className="h-12 w-12 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                      </div>
                      <p className="text-lg font-medium">Listening...</p>
                      <div className="flex gap-1">
                        <div className="h-2 w-2 bg-primary rounded-full animate-bounce"></div>
                        <div
                          className="h-2 w-2 bg-primary rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                        <div
                          className="h-2 w-2 bg-primary rounded-full animate-bounce"
                          style={{ animationDelay: "0.4s" }}
                        ></div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center space-y-4">
                      <MicOff className="h-16 w-16 text-muted-foreground mx-auto" />
                      <p className="text-muted-foreground">
                        Click "Start Listening" or upload a file to begin
                      </p>
                    </div>
                  )}
                </div>

                {/* Caption Display */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg">Live Captions</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowSimplified(!showSimplified)}
                    >
                      {showSimplified ? "Show Original" : "Show Simplified"}
                    </Button>
                  </div>

                  <div className="bg-card border-2 border-border rounded-xl p-6 min-h-[200px] max-h-[300px] overflow-y-auto">
                    {isListening ? (
                      <div className="space-y-4">
                        {currentCaptions.map((caption) => (
                          <div
                            key={caption.id}
                            className="animate-fade-in bg-primary/5 rounded-lg p-4"
                          >
                            <p className="text-lg leading-relaxed mb-2">{caption.text}</p>
                            <p className="text-xs text-muted-foreground">{caption.timestamp}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="h-full flex items-center justify-center text-muted-foreground">
                        Captions will appear here during live audio capture
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* ISL Avatar Display */}
          {(displayMode === "avatar" || displayMode === "both") && (
            <Card
              className={`rounded-2xl border-2 ${
                displayMode === "avatar" ? "lg:col-span-3" : ""
              }`}
            >
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4">ISL Avatar</h3>
                <div className="aspect-square bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl flex items-center justify-center relative overflow-hidden">
                  {isListening ? (
                    <div className="text-center space-y-4">
                      <div className="relative">
                        <div className="h-32 w-32 rounded-full bg-accent/20 animate-pulse"></div>
                        <User className="h-16 w-16 text-accent absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                      </div>
                      <p className="text-lg font-medium">Avatar Animating...</p>
                      <Badge variant="secondary">ISL Translation Active</Badge>
                    </div>
                  ) : (
                    <div className="text-center space-y-4">
                      <User className="h-24 w-24 text-muted-foreground mx-auto" />
                      <p className="text-muted-foreground">
                        ISL avatar will appear here during captioning
                      </p>
                    </div>
                  )}
                </div>

                {/* Emotion Indicator */}
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Emotion Context:</span>
                    <Badge variant="outline">Neutral</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
      <HelpPopover />
    </div>
  );
};

export default LiveCaptioning;