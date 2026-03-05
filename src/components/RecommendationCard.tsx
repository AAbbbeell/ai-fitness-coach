import { Dumbbell, Heart, Wind, Footprints } from "lucide-react";

interface RecommendationCardProps {
  goal: string;
}

const recommendations: Record<string, Array<{ icon: typeof Dumbbell; name: string; desc: string; sets: string }>> = {
  "build muscle": [
    { icon: Dumbbell, name: "Bench Press", desc: "Chest & triceps compound movement", sets: "4×8-10" },
    { icon: Dumbbell, name: "Barbell Squats", desc: "Legs & core compound movement", sets: "4×8-10" },
    { icon: Dumbbell, name: "Deadlifts", desc: "Full posterior chain", sets: "3×6-8" },
    { icon: Dumbbell, name: "Pull-ups", desc: "Back & biceps", sets: "3×8-12" },
  ],
  "lose weight": [
    { icon: Wind, name: "HIIT Circuit", desc: "20 min high-intensity intervals", sets: "4 rounds" },
    { icon: Footprints, name: "Incline Walk", desc: "30 min fat-burning zone", sets: "1 session" },
    { icon: Dumbbell, name: "Kettlebell Swings", desc: "Full body metabolic burn", sets: "4×15" },
    { icon: Heart, name: "Jump Rope", desc: "Cardio conditioning", sets: "3×3 min" },
  ],
  "improve endurance": [
    { icon: Footprints, name: "Tempo Run", desc: "Sustained moderate pace", sets: "30 min" },
    { icon: Wind, name: "Rowing Intervals", desc: "500m repeats with rest", sets: "6 rounds" },
    { icon: Heart, name: "Cycling", desc: "Steady-state endurance", sets: "45 min" },
    { icon: Dumbbell, name: "Circuit Training", desc: "Low rest, full body", sets: "3 rounds" },
  ],
  default: [
    { icon: Dumbbell, name: "Push-ups", desc: "Upper body foundation", sets: "3×15" },
    { icon: Footprints, name: "Walking", desc: "30 min daily activity", sets: "1 session" },
    { icon: Heart, name: "Stretching", desc: "Full body mobility", sets: "15 min" },
    { icon: Wind, name: "Bodyweight Squats", desc: "Lower body basics", sets: "3×20" },
  ],
};

const RecommendationCard = ({ goal }: RecommendationCardProps) => {
  const key = Object.keys(recommendations).find((k) => goal.toLowerCase().includes(k)) || "default";
  const items = recommendations[key];

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.name}
          className="glass-card group flex items-center gap-4 rounded-xl p-4 transition-all hover:border-primary/30"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
            <item.icon className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between">
              <h4 className="font-heading text-sm font-semibold">{item.name}</h4>
              <span className="text-xs font-medium text-primary">{item.sets}</span>
            </div>
            <p className="text-xs text-muted-foreground">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecommendationCard;
