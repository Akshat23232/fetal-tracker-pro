import { Bookmark } from "lucide-react";
import { Button } from "./ui/button";

const ArticleCard = () => {
  return (
    <div className="gradient-pink rounded-xl p-4 relative">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-semibold text-primary">Leap</span>
          <span className="text-xs text-muted-foreground">Articles</span>
        </div>
        <Button
          variant="secondary"
          size="sm"
          className="h-7 px-2 text-xs bg-background/80 hover:bg-background shadow-sm"
        >
          <Bookmark className="w-3 h-3 mr-1" />
          Save
        </Button>
      </div>
      <p className="text-sm font-medium mt-6 text-foreground">
        DFM (fetal movement)
      </p>
    </div>
  );
};

export default ArticleCard;
