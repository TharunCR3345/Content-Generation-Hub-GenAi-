import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface GeneratorCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
  route: string;
}

export const GeneratorCard = ({ title, description, icon: Icon, gradient, route }: GeneratorCardProps) => {
  return (
    <Link to={route} className="group">
      <Card className="relative overflow-hidden border-border/50 bg-gradient-card backdrop-blur-sm hover:border-primary/30 transition-all duration-300 hover:shadow-glow hover:scale-[1.02] p-6">
        {/* Gradient overlay */}
        <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity ${gradient}`} />
        
        <div className="relative space-y-4">
          <div className="flex items-start justify-between">
            <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <Icon className="w-6 h-6 text-primary" />
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>

          <Button 
            variant="ghost" 
            className="w-full group-hover:bg-primary/10 transition-colors"
          >
            Open Generator →
          </Button>
        </div>
      </Card>
    </Link>
  );
};
