import { ProgressChart } from '../ProgressChart';
import { Task, Subject } from '@shared/schema';
import { addDays } from 'date-fns';

export default function ProgressChartExample() {
  // todo: remove mock functionality
  const mockSubjects: Subject[] = [
    { id: '1', name: 'Mathematics', color: 'chart-4', description: 'Advanced calculus' },
    { id: '2', name: 'Biology', color: 'chart-2', description: 'Molecular biology' },
    { id: '3', name: 'History', color: 'chart-3', description: 'World history' },
  ];

  const mockTasks: Task[] = [
    {
      id: '1',
      title: 'Calculus Assignment 1',
      subjectId: '1',
      priority: 'high',
      status: 'completed',
      dueDate: new Date().toISOString(),
      estimatedDuration: 90,
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      title: 'Calculus Assignment 2',
      subjectId: '1',
      priority: 'medium',
      status: 'pending',
      dueDate: addDays(new Date(), 1).toISOString(),
      estimatedDuration: 90,
      createdAt: new Date().toISOString(),
    },
    {
      id: '3',
      title: 'Biology Lab Report',
      subjectId: '2',
      priority: 'medium',
      status: 'completed',
      dueDate: addDays(new Date(), 2).toISOString(),
      estimatedDuration: 120,
      createdAt: new Date().toISOString(),
    },
    {
      id: '4',
      title: 'History Essay',
      subjectId: '3',
      priority: 'low',
      status: 'in-progress',
      dueDate: addDays(new Date(), 3).toISOString(),
      estimatedDuration: 180,
      createdAt: new Date().toISOString(),
    },
  ];

  return (
    <div className="w-full max-w-md">
      <ProgressChart tasks={mockTasks} subjects={mockSubjects} />
    </div>
  );
}