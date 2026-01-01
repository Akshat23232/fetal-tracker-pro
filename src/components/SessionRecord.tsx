import { KickSession } from "@/types/session";

interface SessionRecordProps {
  session: KickSession;
}

const SessionRecord = ({ session }: SessionRecordProps) => {
  return (
    <div className="flex items-center justify-between py-3 border-b border-border last:border-b-0">
      <span className="text-sm text-foreground">
        {session.dayOfWeek} • {session.formattedDate}
      </span>
      <span className="text-sm text-muted-foreground">
        {session.durationMinutes} mins
      </span>
    </div>
  );
};

export default SessionRecord;
