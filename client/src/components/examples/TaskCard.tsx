import { TaskCard } from '../TaskCard';
import { Task, Subject } from '@shared/schema';

export default function TaskCardExample() {
  // todo: remove mock functionality
  const mockTask: Task = {
    id: '1',
    title: 'Complete calculus homework',
    description: 'Solve problems 1-15 from chapter 3, focusing on integration techniques',
    subjectId: 'math-101',
    priority: 'high',
    status: 'in-progress',
    dueDate: new Date().toISOString(),
    estimatedDuration: 90,
    createdAt: new Date().toISOString(),
  };

  const mockSubject: Subject = {
    id: 'math-101',
    name: 'Mathematics',
    color: 'chart-4',
    description: 'Advanced calculus and algebra',
  };

  const handleStatusChange = (taskId: string, status: Task["status"]) => {
    console.log('Status changed:', taskId, status);
  };

  const handleEdit = (task: Task) => {
    console.log('Edit task:', task);
  };

  return (
    <div className="w-full max-w-md">
      <TaskCard
        task={mockTask}
        subject={mockSubject}
        onStatusChange={handleStatusChange}
        onEdit={handleEdit}
      />
    </div>
  );
}