import { useState } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, isSameDay } from "date-fns";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Task, Subject } from "@shared/schema";

interface CalendarViewProps {
  tasks: Task[];
  subjects: Subject[];
  onTaskClick?: (task: Task) => void;
  onDateClick?: (date: Date) => void;
  onAddTask?: () => void;
}

export function CalendarView({ tasks, subjects, onTaskClick, onDateClick, onAddTask }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getTasksForDate = (date: Date) => {
    return tasks.filter(task => {
      const taskDate = new Date(task.dueDate);
      return isSameDay(taskDate, date);
    });
  };

  const getSubjectById = (subjectId: string) => {
    return subjects.find(s => s.id === subjectId);
  };

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl">
            {format(currentDate, "MMMM yyyy")}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={previousMonth}
              data-testid="button-previous-month"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextMonth}
              data-testid="button-next-month"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            {onAddTask && (
              <Button onClick={onAddTask} size="sm" data-testid="button-add-task-calendar">
                <Plus className="h-4 w-4 mr-2" />
                Add Task
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {/* Calendar Header */}
        <div className="grid grid-cols-7 gap-1 mb-4">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {days.map((day) => {
            const dayTasks = getTasksForDate(day);
            const isCurrentMonth = isSameMonth(day, currentDate);
            const isTodayDate = isToday(day);

            return (
              <div
                key={day.toISOString()}
                className={`
                  min-h-[120px] p-2 border rounded-md cursor-pointer transition-colors
                  ${isCurrentMonth ? "bg-background" : "bg-muted/30"}
                  ${isTodayDate ? "ring-2 ring-primary" : ""}
                  hover:bg-accent/50
                `}
                onClick={() => onDateClick?.(day)}
                data-testid={`calendar-day-${format(day, "yyyy-MM-dd")}`}
              >
                <div className={`text-sm font-medium mb-2 ${isTodayDate ? "text-primary" : ""}`}>
                  {format(day, "d")}
                </div>
                
                <div className="space-y-1">
                  {dayTasks.slice(0, 3).map((task) => {
                    const subject = getSubjectById(task.subjectId);
                    return (
                      <div
                        key={task.id}
                        className="text-xs p-1 rounded cursor-pointer hover:opacity-80 transition-opacity"
                        style={{
                          backgroundColor: subject ? `hsl(var(--${subject.color}) / 0.1)` : undefined,
                          borderLeft: subject ? `3px solid hsl(var(--${subject.color}))` : undefined,
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onTaskClick?.(task);
                        }}
                        data-testid={`calendar-task-${task.id}`}
                      >
                        <div className={`font-medium truncate ${task.status === "completed" ? "line-through opacity-60" : ""}`}>
                          {task.title}
                        </div>
                        {task.status === "completed" && (
                          <Badge variant="secondary" className="h-4 text-xs mt-1">
                            Done
                          </Badge>
                        )}
                      </div>
                    );
                  })}
                  
                  {dayTasks.length > 3 && (
                    <div className="text-xs text-muted-foreground text-center py-1">
                      +{dayTasks.length - 3} more
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}