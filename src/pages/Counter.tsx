import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Info, Square, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import MobileContainer from "@/components/MobileContainer";
import InfoSheet from "@/components/InfoSheet";
import { formatDuration, saveSession, getDayOfWeek, formatDateShort, generateId } from "@/utils/storage";
import { toast } from "sonner";

const Counter = () => {
  const navigate = useNavigate();
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning]);

  const handleToggle = useCallback(() => {
    setIsRunning((prev) => !prev);
  }, []);

  const handleSave = useCallback(() => {
    if (seconds === 0) {
      toast.error("Start the timer first");
      return;
    }

    const now = new Date();
    const durationMinutes = Math.ceil(seconds / 60);

    saveSession({
      id: generateId(),
      date: now.toISOString(),
      durationMinutes,
      dayOfWeek: getDayOfWeek(now),
      formattedDate: formatDateShort(now),
    });

    toast.success("Session saved successfully!");
    navigate("/");
  }, [seconds, navigate]);

  const handleBack = useCallback(() => {
    navigate("/");
  }, [navigate]);

  return (
    <MobileContainer>
      <div className="flex flex-col h-[calc(100%-44px)]">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={handleBack}
            className="p-1 -ml-1 hover:bg-muted rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-base font-semibold text-foreground">
            Record DFM
          </h1>
          <button
            onClick={() => setShowInfo(true)}
            className="p-1 -mr-1 hover:bg-muted rounded-full transition-colors"
          >
            <Info className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-4">
          <p className="text-base text-foreground mb-8">
            Stop recording after 10 kicks
          </p>

          {/* Timer Display */}
          <div className="text-6xl font-light text-primary tracking-wider mb-12">
            {formatDuration(seconds)}
          </div>

          {/* Control Button */}
          <button
            onClick={handleToggle}
            className="w-16 h-16 rounded-full border-2 border-border flex items-center justify-center hover:bg-muted transition-colors mb-8"
          >
            {isRunning ? (
              <Square className="w-6 h-6 text-foreground fill-foreground" />
            ) : (
              <Play className="w-6 h-6 text-foreground fill-foreground ml-1" />
            )}
          </button>

          {/* Save Button */}
          <Button
            onClick={handleSave}
            className="w-full max-w-xs h-12 bg-secondary text-secondary-foreground hover:bg-secondary/80 font-medium"
          >
            Save
          </Button>

          {/* Help Link */}
          <button className="mt-6 text-sm text-primary font-medium">
            What if I am not getting enough kicks?
          </button>
        </div>
      </div>

      <InfoSheet open={showInfo} onOpenChange={setShowInfo} />
    </MobileContainer>
  );
};

export default Counter;
