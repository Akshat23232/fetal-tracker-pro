import { ReactNode } from "react";

interface MobileContainerProps {
  children: ReactNode;
}

const MobileContainer = ({ children }: MobileContainerProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-[390px] min-h-[700px] bg-background rounded-[2.5rem] shadow-2xl overflow-hidden relative">
        {/* Status bar simulation */}
        <div className="h-11 bg-background flex items-center justify-between px-6 pt-2">
          <span className="text-sm font-semibold">9:41</span>
          <div className="flex items-center gap-1">
            <div className="w-4 h-3 flex items-end gap-[2px]">
              <div className="w-[3px] h-1 bg-foreground rounded-sm" />
              <div className="w-[3px] h-2 bg-foreground rounded-sm" />
              <div className="w-[3px] h-3 bg-foreground rounded-sm" />
              <div className="w-[3px] h-3 bg-foreground rounded-sm" />
            </div>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z" />
            </svg>
            <div className="w-6 h-3 border border-foreground rounded-sm relative">
              <div className="absolute right-0.5 top-0.5 bottom-0.5 left-0.5 bg-foreground rounded-sm" style={{ width: "80%" }} />
            </div>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
};

export default MobileContainer;
