import { Task, Subject } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface ProgressChartProps {
  tasks: Task[];
  subjects: Subject[];
  className?: string;
}

export function ProgressChart({ tasks, subjects, className }: ProgressChartProps) {
  const calculateSubjectProgress = (subjectId: string) => {
    const subjectTasks = tasks.filter(task => task.subjectId === subjectId);
    if (subjectTasks.length === 0) return { completed: 0, total: 0, percentage: 0 };
    
    const completed = subjectTasks.filter(task => task.status === "completed").length;
    const percentage = Math.round((completed / subjectTasks.length) * 100);
    
    return {
      completed,
      total: subjectTasks.length,
      percentage,
    };
  };

  const overallProgress = () => {
    if (tasks.length === 0) return { completed: 0, total: 0, percentage: 0 };
    
    const completed = tasks.filter(task => task.status === "completed").length;
    const percentage = Math.round((completed / tasks.length) * 100);
    
    return {
      completed,
      total: tasks.length,
      percentage,
    };
  };

  const overall = overallProgress();

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-lg">Progress Overview</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Overall Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-medium">Overall Progress</span>
            <Badge variant="secondary" data-testid="badge-overall-progress">
              {overall.completed}/{overall.total} tasks
            </Badge>
          </div>
          <Progress 
            value={overall.percentage} 
            className="h-3"
            data-testid="progress-overall"
          />
          <div className="text-right text-sm text-muted-foreground">
            {overall.percentage}% completed
          </div>
        </div>

        {/* Subject Progress */}
        <div className="space-y-4">
          <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
            By Subject
          </h4>
          
          {subjects.map((subject) => {
            const progress = calculateSubjectProgress(subject.id);
            
            return (
              <div key={subject.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full bg-${subject.color}`} />
                    <span className="font-medium text-sm">{subject.name}</span>
                  </div>
                  <Badge variant="outline" data-testid={`badge-subject-progress-${subject.id}`}>
                    {progress.completed}/{progress.total}
                  </Badge>
                </div>
                
                {progress.total > 0 ? (
                  <>
                    <Progress 
                      value={progress.percentage} 
                      className="h-2"
                      data-testid={`progress-subject-${subject.id}`}
                    />
                    <div className="text-right text-xs text-muted-foreground">
                      {progress.percentage}% completed
                    </div>
                  </>
                ) : (
                  <div className="text-xs text-muted-foreground italic">
                    No tasks yet
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {tasks.filter(t => t.status === "completed").length}
            </div>
            <div className="text-xs text-muted-foreground">Completed</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-500">
              {tasks.filter(t => t.status === "in-progress").length}
            </div>
            <div className="text-xs text-muted-foreground">In Progress</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-muted-foreground">
              {tasks.filter(t => t.status === "pending").length}
            </div>
            <div className="text-xs text-muted-foreground">Pending</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}