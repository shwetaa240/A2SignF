import { HelpCircle, Mic, MessageSquare, User, Combine, Languages, Wifi, WifiOff } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const HelpPopover = () => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg hover:scale-110 transition-transform z-50"
          aria-label="Help and guidance"
        >
          <HelpCircle className="h-6 w-6 text-primary" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 md:w-96 rounded-2xl p-0" align="end">
        <ScrollArea className="h-[500px]">
          <div className="p-6 space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-2">How to Use Clario</h3>
              <p className="text-sm text-muted-foreground">
                Quick guide to get started with real-time accessibility features
              </p>
            </div>

            <Separator />

            {/* Speech to Text */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Mic className="h-5 w-5 text-primary" />
                <h4 className="font-semibold">Speech to Text</h4>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Click "Start Listening" to capture live audio. Speak clearly, and captions will
                appear in real-time. You can upload audio/video files too.
              </p>
            </div>

            <Separator />

            {/* Text to Avatar */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <User className="h-5 w-5 text-accent" />
                <h4 className="font-semibold">Text to Avatar</h4>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Type any text and watch it transform into Indian Sign Language (ISL) through an
                animated avatar. Great for learning and communication.
              </p>
            </div>

            <Separator />

            {/* Display Modes */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Combine className="h-5 w-5 text-primary" />
                <h4 className="font-semibold">Display Modes</h4>
              </div>
              <div className="space-y-3 mt-2">
                <div className="flex items-start gap-2">
                  <MessageSquare className="h-4 w-4 text-primary mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Text Only</p>
                    <p className="text-xs text-muted-foreground">View captions without avatar</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <User className="h-4 w-4 text-accent mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Avatar Only</p>
                    <p className="text-xs text-muted-foreground">Watch ISL animation without text</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Combine className="h-4 w-4 text-success mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Both</p>
                    <p className="text-xs text-muted-foreground">See captions and avatar together</p>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Languages */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Languages className="h-5 w-5 text-primary" />
                <h4 className="font-semibold">Multilingual Support</h4>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Choose from 9 Indian languages including Hindi, English, Marathi, Gujarati, Tamil,
                Telugu, Bengali, Malayalam, and Odia. Language auto-detection coming soon!
              </p>
            </div>

            <Separator />

            {/* Offline Mode */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <WifiOff className="h-5 w-5 text-destructive" />
                <h4 className="font-semibold">Offline Mode</h4>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                If connection is lost, Clario automatically switches to offline mode with local
                inference. Look for the status indicator to see your connection state.
              </p>
            </div>

            <Separator />

            {/* Tips */}
            <div className="space-y-2">
              <h4 className="font-semibold">Pro Tips</h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex gap-2">
                  <span>•</span>
                  <span>Adjust caption speed in Settings for comfortable reading</span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>Use keyboard shortcuts: Tab to navigate, Enter to activate</span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>Enable simplified text mode for easier comprehension</span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>Customize avatar style and signing speed to your preference</span>
                </li>
              </ul>
            </div>
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
};

export default HelpPopover;
