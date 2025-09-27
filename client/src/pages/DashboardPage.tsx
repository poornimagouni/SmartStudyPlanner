import { useState, useEffect } from "react";
import { Dashboard } from "@/components/Dashboard";
import { TaskForm } from "@/components/TaskForm";
import { Task, Subject, InsertTask } from "@shared/schema";
import { LocalStorageManager } from "@/lib/storage";
import { Dialog, DialogContent } from "@/components/ui/dialog";

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Load data from localStorage on mount
  useEffect(() => {
    const loadedTasks = LocalStorageManager.getTasks();
    const loadedSubjects = LocalStorageManager.getSubjects();
    
    setTasks(loadedTasks);
    setSubjects(loadedSubjects);

    // Create default subjects if none exist
    if (loadedSubjects.length === 0) {
      const defaultSubjects: Subject[] = [
        { id: 'math-101', name: 'Mathematics', color: 'chart-4', description: 'Advanced calculus and algebra' },
        { id: 'bio-101', name: 'Biology', color: 'chart-2', description: 'Molecular biology and genetics' },
        { id: 'hist-101', name: 'History', color: 'chart-3', description: 'World history and civilizations' },
        { id: 'cs-101', name: 'Computer Science', color: 'chart-1', description: 'Programming and algorithms' },
      ];
      setSubjects(defaultSubjects);
      LocalStorageManager.saveSubjects(defaultSubjects);
    }
  }, []);

  const handleTaskClick = (task: Task) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  const handleTaskStatusChange = (taskId: string, status: Task["status"]) => {
    const updatedTasks = tasks.map(task => {
      if (task.id === taskId) {
        const updatedTask = { 
          ...task, 
          status,
          completedAt: status === "completed" ? new Date().toISOString() : undefined
        };
        return updatedTask;
      }
      return task;
    });
    
    setTasks(updatedTasks);
    LocalStorageManager.saveTasks(updatedTasks);
  };

  const handleAddTask = () => {
    setEditingTask(null);
    setShowTaskForm(true);
  };

  const handleTaskSubmit = (taskData: InsertTask) => {
    if (editingTask) {
      // Update existing task
      const updatedTasks = tasks.map(task => 
        task.id === editingTask.id 
          ? { ...task, ...taskData }
          : task
      );
      setTasks(updatedTasks);
      LocalStorageManager.saveTasks(updatedTasks);
    } else {
      // Create new task
      const newTask: Task = {
        id: Math.random().toString(36).substr(2, 9),
        ...taskData,
        createdAt: new Date().toISOString(),
      };
      const updatedTasks = [...tasks, newTask];
      setTasks(updatedTasks);
      LocalStorageManager.saveTasks(updatedTasks);
    }
    
    setShowTaskForm(false);
    setEditingTask(null);
  };

  const handleTaskFormCancel = () => {
    setShowTaskForm(false);
    setEditingTask(null);
  };

  return (
    <div data-testid="page-dashboard">
      <Dashboard
        tasks={tasks}
        subjects={subjects}
        onTaskClick={handleTaskClick}
        onTaskStatusChange={handleTaskStatusChange}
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