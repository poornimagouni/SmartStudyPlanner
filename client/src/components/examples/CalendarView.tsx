import { CalendarView } from '../CalendarView';
import { Task, Subject } from '@shared/schema';
import { addDays, addHours } from 'date-fns';

export default function CalendarViewExample() {
  // todo: remove mock functionality
  const mockSubjects: Subject[] = [
    { id: '1', name: 'Mathematics', color: 'chart-4', description: 'Advanced calculus' },
    { id: '2', name: 'Biology', color: 'chart-2', description: 'Molecular biology' },
    { id: '3', name: 'History', color: 'chart-3', description: 'World history' },
  ];

  const mockTasks: Task[] = [
    {
      id: '1',
      title: 'Calculus Assignment',
      description: 'Chapter 3 problems',
      subjectId: '1',
      priority: 'high',
      status: 'pending',
      dueDate: new Date().toISOString(),
      estimatedDuration: 90,
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      title: 'Biology Lab Report',
      description: 'DNA extraction lab',
      subjectId: '2',
      priority: 'medium',
      status: 'completed',
      dueDate: addDays(new Date(), 1).toISOString(),
      estimatedDuration: 120,
      createdAt: new Date().toISOString(),
    },
    {
      id: '3',
      title: 'History Essay',
      description: 'World War II analysis',
      subjectId: '3',
      priority: 'low',
      status: 'in-progress',
      dueDate: addDays(new Date(), 3).toISOString(),
      estimatedDuration: 180,
      createdAt: new Date().toISOString(),
    },
  ];

  const handleTaskClick = (task: Task) => {
    console.log('Task clicked:', task);
  };

  const handleDateClick = (date: Date) => {
    console.log('Date clicked:', date);
  };

  const handleAddTask = () => {
    console.log('Add task clicked');
  };

  return (
    <div className="w-full">
      <CalendarView
        tasks={mockTasks}
        subjects={mockSubjects}
        onTaskClick={handleTaskClick}
        onDateClick={handleDateClick}
        onAddTask={handleAddTask}
      />
    </div>
  );
}