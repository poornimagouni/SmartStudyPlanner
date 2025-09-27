import { useState, useEffect } from "react";
import { Plus, Target, Calendar, TrendingUp } from "lucide-react";
import { ProgressChart } from "@/components/ProgressChart";
import { Task, Subject, StudyGoal } from "@shared/schema";
import { LocalStorageManager } from "@/lib/storage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { format, parseISO, isPast } from "date-fns";

export default function GoalsPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [goals, setGoals] = useState<StudyGoal[]>([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const loadedTasks = LocalStorageManager.getTasks();
    const loadedSubjects = LocalStorageManager.getSubjects();
    const loadedGoals = LocalStorageManager.getGoals();
    
    setTasks(loadedTasks);
    setSubjects(loadedSubjects);
    setGoals(loadedGoals);

    // Create sample goals if none exist
    if (loadedGoals.length === 0 && loadedTasks.length > 0) {
      const sampleGoals: StudyGoal[] = [
        {
          id: 'goal-1',
          title: 'Complete Semester Coursework',
          description: 'Finish all assignments and projects for this semester',
          targetDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
          progress: 65,
          status: 'active',
          relatedTasks: loadedTasks.slice(0, 3).map(t => t.id),
          createdAt: new Date().toISOString(),
        },
        {
          id: 'goal-2',
          title: 'Prepare for Final Exams',
          description: 'Study and review all materials for upcoming final examinations',
          targetDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(), // 60 days from now
          progress: 25,
          status: 'active',
          relatedTasks: loadedTasks.slice(2, 5).map(t => t.id),
          createdAt: new Date().toISOString(),
        },
      ];
      setGoals(sampleGoals);
      LocalStorageManager.saveGoals(sampleGoals);
    }
  }, []);

  const getTasksForGoal = (goal: StudyGoal) => {
    return tasks.filter(task => goal.relatedTasks.includes(task.id));
  };

  const calculateActualProgress = (goal: StudyGoal) => {
    const relatedTasks = getTasksForGoal(goal);
    if (relatedTasks.length === 0) return 0;
    
    const completedTasks = relatedTasks.filter(task => task.status === "completed").length;
    return Math.round((completedTasks / relatedTasks.length) * 100);
  };

  const getSubjectById = (subjectId: string) => {
    return subjects.find(s => s.id === subjectId);
  };

  const getGoalStatusColor = (goal: StudyGoal) => {
    const targetDate = parseISO(goal.targetDate);
    const isOverdue = isPast(targetDate) && goal.status !== "completed";
    
    if (goal.status === "completed") return "chart-2";
    if (isOverdue) return "destructive";
    if (goal.status === "paused") return "muted";
    return "chart-3";
  };

  const handleCreateGoal = () => {
    console.log('Create goal clicked');
    // TODO: Implement goal creation modal
  };

  return (
    <div className="space-y-6" data-testid="page-goals">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Study Goals</h1>
          <p className="text-muted-foreground">
            Set and track your academic objectives and milestones
          </p>
        </div>
        <Button onClick={handleCreateGoal} data-testid="button-add-goal">
          <Plus className="h-4 w-4 mr-2" />
          Add Goal
        </Button>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProgressChart tasks={tasks} subjects={subjects} />
        
        {/* Goal Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Goal Statistics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">
                  {goals.filter(g => g.status === "completed").length}
                </div>
                <div className="text-sm text-muted-foreground">Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-500">
                  {goals.filter(g => g.status === "active").length}
                </div>
                <div className="text-sm text-muted-foreground">Active</div>
              </div>
            </div>
            
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span>Average Progress</span>
                <span className="font-medium">
                  {goals.length > 0 
                    ? Math.round(goals.reduce((sum, goal) => sum + goal.progress, 0) / goals.length)
                    : 0
                  }%
                </span>
              </div>
              <Progress 
                value={goals.length > 0 
                  ? goals.reduce((sum, goal) => sum + goal.progress, 0) / goals.length
                  : 0
                } 
                className="h-2"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Goals List */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Your Goals</h2>
        
        {goals.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <div className="text-center">
                <Target className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-medium mb-2">No goals yet</h3>
                <p className="text-muted-foreground mb-4">
                  Set your first study goal to start tracking your progress and achievements.
                </p>
                <Button onClick={handleCreateGoal}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Goal
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {goals.map((goal) => {
              const relatedTasks = getTasksForGoal(goal);
              const actualProgress = calculateActualProgress(goal);
              const targetDate = parseISO(goal.targetDate);
              const isOverdue = isPast(targetDate) && goal.status !== "completed";
              
              return (
                <Card 
                  key={goal.id} 
                  className="hover-elevate cursor-pointer"
                  data-testid={`card-goal-${goal.id}`}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg">{goal.title}</CardTitle>
                        {goal.description && (
                          <p className="text-sm text-muted-foreground mt-1">
                            {goal.description}
                          </p>
                        )}
                      </div>
                      <Badge 
                        variant="outline" 
                        className={`ml-2 bg-${getGoalStatusColor(goal)}/10`}
                      >
                        {goal.status === "completed" ? "Completed" : 
                         isOverdue ? "Overdue" : 
                         goal.status === "paused" ? "Paused" : "Active"}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Progress */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Progress</span>
                        <span className="font-medium">{goal.progress}%</span>
                      </div>
                      <Progress value={goal.progress} className="h-2" />
                      
                      {actualProgress !== goal.progress && (
                        <div className="text-xs text-muted-foreground">
                          <TrendingUp className="h-3 w-3 inline mr-1" />
                          Task completion: {actualProgress}%
                        </div>
                      )}
                    </div>

                    {/* Target Date */}
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className={isOverdue ? "text-destructive font-medium" : "text-muted-foreground"}>
                        Target: {format(targetDate, "MMM d, yyyy")}
                      </span>
                    </div>

                    {/* Related Tasks */}
                    <div>
                      <div className="text-sm font-medium mb-2">
                        Related Tasks ({relatedTasks.length})
                      </div>
                      <div className="space-y-1">
                        {relatedTasks.slice(0, 3).map((task) => {
                          const subject = getSubjectById(task.subjectId);
                          return (
                            <div key={task.id} className="flex items-center gap-2 text-sm">
                              {subject && (
                                <div className={`w-2 h-2 rounded-full bg-${subject.color}`} />
                              )}
                              <span className={task.status === "completed" ? "line-through text-muted-foreground" : ""}>
                                {task.title}
                              </span>
                              <Badge variant="outline" className="ml-auto h-5 text-xs">
                                {task.status}
                              </Badge>
                            </div>
                          );
                        })}
                        {relatedTasks.length > 3 && (
                          <div className="text-xs text-muted-foreground">
                            +{relatedTasks.length - 3} more tasks
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}