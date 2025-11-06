// src/pages/TextToAvatar.tsx

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HelpPopover from "@/components/HelpPopover";
import LanguageSelector from "@/components/LanguageSelector";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { User, Play, Download, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const TextToAvatar = () => {
  const { toast } = useToast();
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("en");
  const [isAnimating, setIsAnimating] = useState(false);

  const handleGenerate = () => {
    if (!text.trim()) {
      toast({
        title: "Input Required",
        description: "Please enter some text to convert to ISL",
        variant: "destructive",
      });
      return;
    }

    setIsAnimating(true);
    toast({
      title: "Generating ISL Animation",
      description: "Converting your text to Indian Sign Language...",
    });

    // Simulate animation generation
    setTimeout(() => {
      setIsAnimating(false);
      toast({
        title: "Animation Ready",
        description: "Your ISL avatar animation is complete!",
      });
    }, 3000);
  };

  const handleReplay = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 3000);
  };

  const handleDownload = () => {
    toast({
      title: "Download",
      description: "Animation download feature coming soon!",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Text to ISL Avatar</h1>
          <p className="text-muted-foreground">
            Convert any text into Indian Sign Language animation
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Card */}
          <Card className="rounded-2xl border-2 h-fit">
            <CardContent className="p-6 space-y-6">
              <div>
                <label className="text-sm font-medium mb-2 block">Select Language</label>
                <LanguageSelector value={language} onValueChange={setLanguage} />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Enter Text</label>
                <Textarea
                  placeholder="Type your message here... (e.g., 'Hello, how are you?')"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="min-h-[200px] rounded-xl border-2 text-base resize-none"
                  aria-label="Text input for ISL conversion"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  {text.length} characters • Maximum 500
                </p>
              </div>

              <Button
                onClick={handleGenerate}
                variant="hero"
                size="lg"
                className="w-full btn-glare-effect btn-hero-shimmer"
                disabled={isAnimating}
              >
                {isAnimating ? (
                  <>
                    <div className="h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Play className="h-5 w-5 mr-2" />
                    Generate ISL Animation
                  </>
                )}
                <span className="glare" />
              </Button>
            </CardContent>
          </Card>

          {/* Avatar Display Card */}
          <Card className="rounded-2xl border-2 h-fit">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg">ISL Avatar Preview</h3>
                {isAnimating && <Badge variant="default">Animating...</Badge>}
              </div>

              <div className="aspect-square bg-gradient-to-br from-primary/5 via-accent/5 to-success/5 rounded-2xl flex items-center justify-center relative overflow-hidden">
                {isAnimating ? (
                  <div className="text-center space-y-4 animate-fade-in">
                    <div className="relative">
                      <div className="h-32 w-32 rounded-full bg-accent/20 animate-pulse"></div>
                      <User className="h-16 w-16 text-accent absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-bounce-subtle" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-lg font-medium">Translating to ISL...</p>
                      <div className="flex gap-1 justify-center">
                        <div className="h-2 w-2 bg-accent rounded-full animate-bounce"></div>
                        <div
                          className="h-2 w-2 bg-accent rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                        <div
                          className="h-2 w-2 bg-accent rounded-full animate-bounce"
                          style={{ animationDelay: "0.4s" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ) : text.trim() ? (
                  <div className="text-center space-y-4">
                    <div className="h-32 w-32 rounded-full bg-muted flex items-center justify-center mx-auto">
                      <User className="h-16 w-16 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-lg font-medium mb-2">Ready to Generate</p>
                      <p className="text-sm text-muted-foreground">
                        Click "Generate ISL Animation" to see your text in sign language
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center space-y-4">
                    <User className="h-24 w-24 text-muted-foreground mx-auto" />
                    <p className="text-muted-foreground">
                      Enter text on the left to generate ISL animation
                    </p>
                  </div>
                )}
              </div>

              {text.trim() && (
                <div className="flex gap-3">
                  <Button variant="outline" size="lg" onClick={handleReplay} className="flex-1 gap-2">
                    <RotateCcw className="h-5 w-5" />
                    Replay
                  </Button>
                  <Button variant="accent" size="lg" onClick={handleDownload} className="flex-1 gap-2">
                    <Download className="h-5 w-5" />
                    Download
                  </Button>
                </div>
              )}

              {/* Info Box */}
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
                <h4 className="font-semibold text-sm mb-2">About ISL Translation</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Our AI converts your text into Indian Sign Language gestures performed by an
                  animated avatar. The translation considers context, grammar, and cultural nuances
                  specific to ISL.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tips Section */}
        <Card className="mt-8 rounded-2xl border-2">
          <CardContent className="p-6">
            <h3 className="font-semibold text-lg mb-4">Tips for Best Results</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                  1
                </div>
                <div>
                  <h4 className="font-medium mb-1">Use Simple Sentences</h4>
                  <p className="text-sm text-muted-foreground">
                    Break complex ideas into shorter, clearer sentences for better translation
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent font-semibold text-sm">
                  2
                </div>
                <div>
                  <h4 className="font-medium mb-1">Check Your Language</h4>
                  <p className="text-sm text-muted-foreground">
                    Ensure the selected language matches your input text for accurate conversion
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-success/10 flex items-center justify-center text-success font-semibold text-sm">
                  3
                </div>
                <div>
                  <h4 className="font-medium mb-1">Avoid Slang</h4>
                  <p className="text-sm text-muted-foreground">
                    Use standard vocabulary for more reliable ISL translation
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                  4
                </div>
                <div>
                  <h4 className="font-medium mb-1">Context Matters</h4>
                  <p className="text-sm text-muted-foreground">
                    Provide full context in your message for better gesture selection
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
      <HelpPopover />
    </div>
  );
};

export default TextToAvatar;