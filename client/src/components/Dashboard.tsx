import { Task, Subject } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TaskCard } from "./TaskCard";
import { ProgressChart } from "./ProgressChart";
import { CheckCircle2, Clock, AlertTriangle, TrendingUp, Plus } from "lucide-react";
import { isToday, isTomorrow, isPast, parseISO } from "date-fns";

interface DashboardProps {
  tasks: Task[];
  subjects: Subject[];
  onTaskClick?: (task: Task) => void;
  onTaskStatusChange?: (taskId: string, status: Task["status"]) => void;
  onAddTask?: () => void;
}

export function Dashboard({ tasks, subjects, onTaskClick, onTaskStatusChange, onAddTask }: DashboardProps) {
  // Quick stats
  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === "completed").length,
    inProgress: tasks.filter(t => t.status === "in-progress").length,
    overdue: tasks.filter(t => isPast(parseISO(t.dueDate)) && t.status !== "completed").length,
  };

  // Today's tasks
  const todayTasks = tasks.filter(task => {
    const taskDate = parseISO(task.dueDate);
    return isToday(taskDate);
  });

  // Tomorrow's tasks
  const tomorrowTasks = tasks.filter(task => {
    const taskDate = parseISO(task.dueDate);
    return isTomorrow(taskDate);
  });

  // Recent completed tasks
  const recentCompletedTasks = tasks
    .filter(task => task.status === "completed")
    .sort((a, b) => new Date(b.completedAt || 0).getTime() - new Date(a.completedAt || 0).getTime())
    .slice(0, 3);

  // High priority pending tasks
  const highPriorityTasks = tasks
    .filter(task => task.priority === "high" && task.status !== "completed")
    .slice(0, 3);

  const getSubjectById = (subjectId: string) => {
    return subjects.find(s => s.id === subjectId);
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Welcome back!</h1>
          <p className="text-muted-foreground">Here's your study progress overview</p>
        </div>
        {onAddTask && (
          <Button onClick={onAddTask} data-testid="button-add-task-dashboard">
            <Plus className="h-4 w-4 mr-2" />
            Add Task
          </Button>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.total}</p>
                <p className="text-sm text-muted-foreground">Total Tasks</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.completed}</p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-orange-500/10 rounded-lg">
                <Clock className="h-5 w-5 text-orange-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.inProgress}</p>
                <p className="text-sm text-muted-foreground">In Progress</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-red-500/10 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-red-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.overdue}</p>
                <p className="text-sm text-muted-foreground">Overdue</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Today's Tasks
              <Badge variant="secondary">{todayTasks.length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {todayTasks.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                No tasks due today. Great job! 🎉
              </p>
            ) : (
              <div className="space-y-3">
                {todayTasks.slice(0, 3).map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    subject={getSubjectById(task.subjectId)}
                    onStatusChange={onTaskStatusChange}
                    onEdit={onTaskClick}
                  />
                ))}
                {todayTasks.length > 3 && (
                  <p className="text-sm text-muted-foreground text-center">
                    +{todayTasks.length - 3} more tasks today
                  </p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tomorrow's Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Tomorrow's Tasks
              <Badge variant="secondary">{tomorrowTasks.length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {tomorrowTasks.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                No tasks due tomorrow.
              </p>
            ) : (
              <div className="space-y-3">
                {tomorrowTasks.slice(0, 3).map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    subject={getSubjectById(task.subjectId)}
                    onStatusChange={onTaskStatusChange}
                    onEdit={onTaskClick}
                  />
                ))}
                {tomorrowTasks.length > 3 && (
                  <p className="text-sm text-muted-foreground text-center">
                    +{tomorrowTasks.length - 3} more tasks tomorrow
                  </p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* High Priority Tasks */}
        {highPriorityTasks.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-500" />
                High Priority
                <Badge variant="destructive">{highPriorityTasks.length}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {highPriorityTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    subject={getSubjectById(task.subjectId)}
                    onStatusChange={onTaskStatusChange}
                    onEdit={onTaskClick}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Progress Chart */}
        <ProgressChart tasks={tasks} subjects={subjects} />
      </div>

      {/* Recent Activity */}
      {recentCompletedTasks.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              Recently Completed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentCompletedTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  subject={getSubjectById(task.subjectId)}
                  onStatusChange={onTaskStatusChange}
                  onEdit={onTaskClick}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}