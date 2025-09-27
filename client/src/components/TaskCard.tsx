import { Clock, Calendar as CalendarIcon, CheckCircle2, Circle, Play } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Task, Subject, PRIORITY_OPTIONS, STATUS_OPTIONS } from "@shared/schema";
import { format, isToday, isTomorrow, isYesterday, parseISO } from "date-fns";

interface TaskCardProps {
  task: Task;
  subject?: Subject;
  onStatusChange?: (taskId: string, status: Task["status"]) => void;
  onEdit?: (task: Task) => void;
  className?: string;
}

export function TaskCard({ task, subject, onStatusChange, onEdit, className }: TaskCardProps) {
  const dueDate = parseISO(task.dueDate);
  const priorityConfig = PRIORITY_OPTIONS.find(p => p.value === task.priority);
  const statusConfig = STATUS_OPTIONS.find(s => s.value === task.status);
  
  const formatDueDate = (date: Date) => {
    if (isToday(date)) return "Today";
    if (isTomorrow(date)) return "Tomorrow";
    if (isYesterday(date)) return "Yesterday";
    return format(date, "MMM d");
  };

  const handleStatusToggle = () => {
    if (!onStatusChange) return;
    
    if (task.status === "completed") {
      onStatusChange(task.id, "pending");
    } else if (task.status === "pending") {
      onStatusChange(task.id, "in-progress");
    } else {
      onStatusChange(task.id, "completed");
    }
  };

  const getStatusIcon = () => {
    switch (task.status) {
      case "completed":
        return <CheckCircle2 className="h-4 w-4 text-green-600" />;
      case "in-progress":
        return <Play className="h-4 w-4 text-orange-500" />;
      default:
        return <Circle className="h-4 w-4 text-muted-foreground" />;
    }
  };

  return (
    <Card 
      className={`hover-elevate cursor-pointer transition-all duration-200 ${className}`}
      onClick={() => onEdit?.(task)}
      data-testid={`card-task-${task.id}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 shrink-0"
              onClick={(e) => {
                e.stopPropagation();
                handleStatusToggle();
              }}
              data-testid={`button-toggle-status-${task.id}`}
            >
              {getStatusIcon()}
            </Button>
            
            <div className="flex-1 min-w-0">
              <h3 className={`font-medium text-sm leading-5 ${task.status === "completed" ? "line-through text-muted-foreground" : ""}`}>
                {task.title}
              </h3>
              {task.description && (
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                  {task.description}
                </p>
              )}
            </div>
          </div>

          <div className="flex gap-2 shrink-0">
            {priorityConfig && (
              <Badge 
                variant="outline" 
                className={`text-xs h-6 bg-${priorityConfig.color}/10 border-${priorityConfig.color}/20`}
                data-testid={`badge-priority-${task.priority}`}
              >
                {priorityConfig.label}
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            {subject && (
              <div className="flex items-center gap-1">
                <div className={`w-2 h-2 rounded-full bg-${subject.color}`} />
                <span>{subject.name}</span>
              </div>
            )}
            
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{task.estimatedDuration}min</span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <CalendarIcon className="h-3 w-3" />
            <span className={`${isToday(dueDate) ? "text-orange-600 font-medium" : ""}`}>
              {formatDueDate(dueDate)}
            </span>
          </div>
        </div>

        {statusConfig && (
          <div className="mt-3 flex items-center gap-2">
            <Badge 
              variant="secondary" 
              className={`text-xs h-6 bg-${statusConfig.color}/10 border-${statusConfig.color}/20`}
              data-testid={`badge-status-${task.status}`}
            >
              {statusConfig.label}
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  );
}