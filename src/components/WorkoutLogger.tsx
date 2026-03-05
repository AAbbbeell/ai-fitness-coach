import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface Exercise {
  name: string;
  sets: string;
  reps: string;
  weight: string;
}

interface WorkoutLoggerProps {
  onClose: () => void;
}

const WorkoutLogger = ({ onClose }: WorkoutLoggerProps) => {
  const [workoutType, setWorkoutType] = useState("");
  const [duration, setDuration] = useState("");
  const [exercises, setExercises] = useState<Exercise[]>([
    { name: "", sets: "", reps: "", weight: "" },
  ]);

  const addExercise = () => {
    setExercises([...exercises, { name: "", sets: "", reps: "", weight: "" }]);
  };

  const removeExercise = (index: number) => {
    setExercises(exercises.filter((_, i) => i !== index));
  };

  const updateExercise = (index: number, field: keyof Exercise, value: string) => {
    const updated = [...exercises];
    updated[index] = { ...updated[index], [field]: value };
    setExercises(updated);
  };

  const handleSave = () => {
    toast.success("Workout logged! 🎉");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
      <div className="glass-card w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl p-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-heading text-xl font-bold">Log Workout</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Workout Type</Label>
              <Select onValueChange={setWorkoutType}>
                <SelectTrigger>
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="strength">Strength</SelectItem>
                  <SelectItem value="cardio">Cardio</SelectItem>
                  <SelectItem value="hiit">HIIT</SelectItem>
                  <SelectItem value="flexibility">Flexibility</SelectItem>
                  <SelectItem value="sports">Sports</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Duration (min)</Label>
              <Input
                type="number"
                placeholder="45"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label>Exercises</Label>
            {exercises.map((ex, i) => (
              <div key={i} className="flex items-end gap-2 rounded-lg bg-secondary/50 p-3">
                <div className="flex-1 space-y-1">
                  <Input
                    placeholder="Exercise name"
                    value={ex.name}
                    onChange={(e) => updateExercise(i, "name", e.target.value)}
                  />
                </div>
                <div className="w-16 space-y-1">
                  <Input
                    placeholder="Sets"
                    type="number"
                    value={ex.sets}
                    onChange={(e) => updateExercise(i, "sets", e.target.value)}
                  />
                </div>
                <div className="w-16 space-y-1">
                  <Input
                    placeholder="Reps"
                    type="number"
                    value={ex.reps}
                    onChange={(e) => updateExercise(i, "reps", e.target.value)}
                  />
                </div>
                <div className="w-20 space-y-1">
                  <Input
                    placeholder="kg"
                    type="number"
                    value={ex.weight}
                    onChange={(e) => updateExercise(i, "weight", e.target.value)}
                  />
                </div>
                {exercises.length > 1 && (
                  <Button variant="ghost" size="icon" onClick={() => removeExercise(i)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                )}
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={addExercise}>
              <Plus className="mr-1 h-3 w-3" /> Add Exercise
            </Button>
          </div>

          <Button variant="hero" className="w-full" onClick={handleSave}>
            Save Workout
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WorkoutLogger;
