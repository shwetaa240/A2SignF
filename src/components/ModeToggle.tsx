import { Button } from "@/components/ui/button";
import { MessageSquare, User, Combine } from "lucide-react";

export type DisplayMode = "text" | "avatar" | "both";

interface ModeToggleProps {
  mode: DisplayMode;
  onModeChange: (mode: DisplayMode) => void;
}

const ModeToggle = ({ mode, onModeChange }: ModeToggleProps) => {
  return (
    <div className="flex items-center gap-2 bg-card border-2 border-border rounded-2xl p-1">
      <Button
        variant={mode === "text" ? "default" : "ghost"}
        size="sm"
        onClick={() => onModeChange("text")}
        className="gap-2"
        aria-label="Text only mode"
      >
        <MessageSquare className="h-4 w-4" />
        <span className="hidden sm:inline">Text</span>
      </Button>
      <Button
        variant={mode === "avatar" ? "default" : "ghost"}
        size="sm"
        onClick={() => onModeChange("avatar")}
        className="gap-2"
        aria-label="Avatar only mode"
      >
        <User className="h-4 w-4" />
        <span className="hidden sm:inline">Avatar</span>
      </Button>
      <Button
        variant={mode === "both" ? "default" : "ghost"}
        size="sm"
        onClick={() => onModeChange("both")}
        className="gap-2"
        aria-label="Both text and avatar mode"
      >
        <Combine className="h-4 w-4" />
        <span className="hidden sm:inline">Both</span>
      </Button>
    </div>
  );
};

export default ModeToggle;
