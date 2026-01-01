import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Settings2 } from "lucide-react";

interface InfoSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const InfoSheet = ({ open, onOpenChange }: InfoSheetProps) => {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="rounded-t-3xl max-h-[85vh] overflow-y-auto">
        <SheetHeader className="text-left pb-4">
          <div className="flex items-center gap-2">
            <Settings2 className="w-5 h-5 text-muted-foreground" />
            <SheetTitle className="text-lg font-semibold">
              Steps to count fetal kicks
            </SheetTitle>
          </div>
        </SheetHeader>
        
        <div className="space-y-4 pb-8">
          <div className="flex gap-3">
            <span className="text-sm text-muted-foreground shrink-0">1.</span>
            <p className="text-sm text-foreground">
              Choose a <span className="font-medium">time</span> when you are{" "}
              <span className="font-medium">least distracted</span> or when you typically{" "}
              <span className="font-medium">feel the fetus move.</span>
            </p>
          </div>
          
          <div className="flex gap-3">
            <span className="text-sm text-muted-foreground shrink-0">2.</span>
            <p className="text-sm text-foreground">
              Get <span className="font-medium">comfortable</span>. Lie on your{" "}
              <span className="font-medium">left side</span> or sit with your feet propped up.
            </p>
          </div>
          
          <div className="flex gap-3">
            <span className="text-sm text-muted-foreground shrink-0">3.</span>
            <p className="text-sm text-foreground">
              Place your <span className="font-medium">hands on your belly.</span>
            </p>
          </div>
          
          <div className="flex gap-3">
            <span className="text-sm text-muted-foreground shrink-0">4.</span>
            <p className="text-sm text-foreground">
              <span className="font-medium">Start a timer</span> or watch the clock.
            </p>
          </div>
          
          <div className="flex gap-3">
            <span className="text-sm text-muted-foreground shrink-0">5.</span>
            <p className="text-sm text-foreground">
              <span className="font-medium">Count</span> each kick. Keep counting until you get to{" "}
              <span className="font-medium">10 kicks / flutters / swishes/rolls.</span>
            </p>
          </div>
          
          <div className="flex gap-3">
            <span className="text-sm text-muted-foreground shrink-0">6.</span>
            <p className="text-sm text-foreground">
              Once you reach <span className="font-medium">10 kicks</span>, jot down how many{" "}
              <span className="font-medium">minutes</span> it took.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-border">
          <button className="text-sm text-primary font-medium">
            What if I am not getting enough kicks?
          </button>
        </div>

        {/* Bottom indicator */}
        <div className="flex justify-center pt-6 pb-2">
          <div className="w-32 h-1 bg-foreground/20 rounded-full" />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default InfoSheet;
