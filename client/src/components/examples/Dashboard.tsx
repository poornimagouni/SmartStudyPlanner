import { Dashboard } from '../Dashboard';
import { Task, Subject } from '@shared/schema';
import { addDays, subDays } from 'date-fns';
import { useState } from 'react';

export default function DashboardExample() {
  // todo: remove mock functionality
  const mockSubjects: Subject[] = [
    { id: '1', name: 'Mathematics', color: 'chart-4', description: 'Advanced calculus' },
    { id: '2', name: 'Biology', color: 'chart-2', description: 'Molecular biology' },
    { id: '3', name: 'History', color: 'chart-3', description: 'World history' },
    { id: '4', name: 'Computer Science', color: 'chart-1', description: 'Programming and algorithms' },
  ];

  const [mockTasks, setMockTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Complete calculus homework',
      description: 'Solve problems 1-15 from chapter 3',
      subjectId: '1',
      priority: 'high',
      status: 'pending',
      dueDate: new Date().toISOString(),
      estimatedDuration: 90,
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      title: 'Biology lab report',
      description: 'DNA extraction analysis',
      subjectId: '2',
      priority: 'medium',
      status: 'completed',
      dueDate: subDays(new Date(), 1).toISOString(),
      estimatedDuration: 120,
      createdAt: subDays(new Date(), 2).toISOString(),
      completedAt: subDays(new Date(), 1).toISOString(),
    },
    {
      id: '3',
      title: 'Read history chapter',
      description: 'Chapter 12: World War II',
      subjectId: '3',
      priority: 'low',
      status: 'in-progress',
      dueDate: addDays(new Date(), 1).toISOString(),
      estimatedDuration: 60,
      createdAt: new Date().toISOString(),
    },
    {
      id: '4',
      title: 'Code review assignment',
      description: 'Review sorting algorithms implementation',
      subjectId: '4',
      priority: 'high',
      status: 'pending',
      dueDate: new Date().toISOString(),
      estimatedDuration: 45,
      createdAt: new Date().toISOString(),
    },
    {
      id: '5',
      title: 'Study for math exam',
      description: 'Review integration techniques',
      subjectId: '1',
      priority: 'high',
      status: 'pending',
      dueDate: addDays(new Date(), 2).toISOString(),
      estimatedDuration: 180,
      createdAt: new Date().toISOString(),
    },
  ]);

  const handleTaskClick = (task: Task) => {
    console.log('Task clicked:', task);
  };

  const handleTaskStatusChange = (taskId: string, status: Task["status"]) => {
    setMockTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, status } : task
    ));
    console.log('Task status changed:', taskId, status);
  };

  const handleAddTask = () => {
    console.log('Add task clicked');
  };

  return (
    <div className="w-full">
      <Dashboard
        tasks={mockTasks}
        subjects={mockSubjects}
        onTaskClick={handleTaskClick}
        onTaskStatusChange={handleTaskStatusChange}
        onAddTask={handleAddTask}
      />
    </div>
  );
}