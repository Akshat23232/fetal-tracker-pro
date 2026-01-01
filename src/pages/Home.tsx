import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Baby } from "lucide-react";
import { Button } from "@/components/ui/button";
import MobileContainer from "@/components/MobileContainer";
import ArticleCard from "@/components/ArticleCard";
import SessionRecord from "@/components/SessionRecord";
import { getSessions } from "@/utils/storage";
import { KickSession } from "@/types/session";

const Home = () => {
  const navigate = useNavigate();
  const [sessions, setSessions] = useState<KickSession[]>([]);

  useEffect(() => {
    setSessions(getSessions());
  }, []);

  return (
    <MobileContainer>
      <div className="flex flex-col h-[calc(100%-44px)] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-base font-semibold text-foreground">
            DFM (Kick counter)
          </h1>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Baby className="w-5 h-5 text-primary" />
            <span className="text-sm">0</span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 pb-8">
          {/* Article Card */}
          <ArticleCard />

          {/* Record Button */}
          <Button
            variant="outline"
            className="w-full mt-4 h-12 text-sm font-medium border-border"
            onClick={() => navigate("/counter")}
          >
            Record fetal movement
          </Button>

          {/* Past Records */}
          <div className="mt-6">
            <h2 className="text-sm font-semibold text-foreground mb-2">
              Past records
            </h2>
            
            {sessions.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">
                No records yet. Start tracking to see your history.
              </p>
            ) : (
              <div className="divide-y divide-border">
                {sessions.map((session) => (
                  <SessionRecord key={session.id} session={session} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </MobileContainer>
  );
};

export default Home;
