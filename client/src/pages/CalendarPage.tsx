import { useState, useEffect } from "react";
import { CalendarView } from "@/components/CalendarView";
import { TaskForm } from "@/components/TaskForm";
import { Task, Subject, InsertTask } from "@shared/schema";
import { LocalStorageManager } from "@/lib/storage";
import { Dialog, DialogContent } from "@/components/ui/dialog";

export default function CalendarPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  // Load data from localStorage on mount
  useEffect(() => {
    const loadedTasks = LocalStorageManager.getTasks();
    const loadedSubjects = LocalStorageManager.getSubjects();
    
    setTasks(loadedTasks);
    setSubjects(loadedSubjects);
  }, []);

  const handleTaskClick = (task: Task) => {
    setEditingTask(task);
    setSelectedDate(null);
    setShowTaskForm(true);
  };

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    setEditingTask(null);
    setShowTaskForm(true);
  };

  const handleAddTask = () => {
    setEditingTask(null);
    setSelectedDate(null);
    setShowTaskForm(true);
  };

  const handleTaskSubmit = (taskData: InsertTask) => {
    if (editingTask) {
      const updatedTasks = tasks.map(task => 
        task.id === editingTask.id 
          ? { ...task, ...taskData }
          : task
      );
      setTasks(updatedTasks);
      LocalStorageManager.saveTasks(updatedTasks);
    } else {
      const newTask: Task = {
        id: Math.random().toString(36).substr(2, 9),
        ...taskData,
        dueDate: selectedDate ? selectedDate.toISOString() : taskData.dueDate,
        createdAt: new Date().toISOString(),
      };
      const updatedTasks = [...tasks, newTask];
      setTasks(updatedTasks);
      LocalStorageManager.saveTasks(updatedTasks);
    }
    
    setShowTaskForm(false);
    setEditingTask(null);
    setSelectedDate(null);
  };

  const handleTaskFormCancel = () => {
    setShowTaskForm(false);
    setEditingTask(null);
    setSelectedDate(null);
  };

  return (
    <div className="space-y-6" data-testid="page-calendar">
      <div>
        <h1 className="text-2xl font-bold">Calendar</h1>
        <p className="text-muted-foreground">
          View your tasks in a calendar layout and plan your study schedule
        </p>
      </div>

      <CalendarView
        tasks={tasks}
        subjects={subjects}
        onTaskClick={handleTaskClick}
        onDateClick={handleDateClick}
        onAddTask={handleAddTask}
      />

      <Dialog open={showTaskForm} onOpenChange={setShowTaskForm}>
        <DialogContent className="max-w-2xl">
          <TaskForm
            subjects={subjects}
            initialData={editingTask ? {
              title: editingTask.title,
              description: editingTask.description,
              subjectId: editingTask.subjectId,
              priority: editingTask.priority,
              status: editingTask.status,
              dueDate: editingTask.dueDate,
              estimatedDuration: editingTask.estimatedDuration,
            } : selectedDate ? {
              dueDate: selectedDate.toISOString(),
            } : undefined}
            onSubmit={handleTaskSubmit}
            onCancel={handleTaskFormCancel}
            isEditing={!!editingTask}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}