import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Dumbbell, Bot, TrendingUp, LogOut, Plus, Flame, Clock, Target } from "lucide-react";
import { toast } from "sonner";
import type { User } from "@supabase/supabase-js";
import WorkoutLogger from "@/components/WorkoutLogger";
import RecommendationCard from "@/components/RecommendationCard";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [showLogger, setShowLogger] = useState(false);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) navigate("/login");
      else setUser(session.user);
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) navigate("/login");
      else setUser(session.user);
    });
    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out");
    navigate("/");
  };

  if (!user) return null;

  const displayName = user.user_metadata?.full_name || user.email?.split("@")[0] || "Athlete";
  const fitnessGoal = user.user_metadata?.fitness_goal?.replace("_", " ") || "General fitness";

  const stats = [
    { icon: Flame, label: "Workouts This Week", value: "—", color: "text-accent" },
    { icon: Clock, label: "Total Minutes", value: "—", color: "text-primary" },
    { icon: Target, label: "Goal", value: fitnessGoal, color: "text-primary" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-2">
            <Dumbbell className="h-6 w-6 text-primary" />
            <span className="font-heading text-lg font-bold">AB-Gym</span>
          </Link>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/chatbot"><Bot className="mr-2 h-4 w-4" /> AI Coach</Link>
            </Button>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-8">
        {/* Greeting */}
        <div className="mb-8">
          <h1 className="font-heading text-3xl font-bold">
            Hey, <span className="text-gradient">{displayName}</span> 💪
          </h1>
          <p className="mt-1 text-muted-foreground">Let's crush today's workout.</p>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="glass-card flex items-center gap-4 rounded-xl p-5">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-secondary ${s.color}`}>
                <s.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className="font-heading text-lg font-semibold capitalize">{s.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div className="mb-8 flex flex-wrap gap-3">
          <Button variant="hero" onClick={() => setShowLogger(true)}>
            <Plus className="mr-2 h-4 w-4" /> Log Workout
          </Button>
          <Button variant="heroOutline" asChild>
            <Link to="/chatbot"><Bot className="mr-2 h-4 w-4" /> Ask AI Coach</Link>
          </Button>
        </div>

        {/* Workout Logger Modal */}
        {showLogger && <WorkoutLogger onClose={() => setShowLogger(false)} />}

        {/* Recommendations */}
        <section>
          <h2 className="mb-4 font-heading text-xl font-bold flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" /> Recommended For You
          </h2>
          <RecommendationCard goal={fitnessGoal} />
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
