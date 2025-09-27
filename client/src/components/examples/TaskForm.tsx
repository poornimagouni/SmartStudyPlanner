import { TaskForm } from '../TaskForm';
import { Subject, InsertTask } from '@shared/schema';

export default function TaskFormExample() {
  // todo: remove mock functionality
  const mockSubjects: Subject[] = [
    { id: '1', name: 'Mathematics', color: 'chart-4', description: 'Advanced calculus and algebra' },
    { id: '2', name: 'Biology', color: 'chart-2', description: 'Molecular biology and genetics' },
    { id: '3', name: 'History', color: 'chart-3', description: 'World history and civilizations' },
  ];

  const handleSubmit = (data: InsertTask) => {
    console.log('Task submitted:', data);
  };

  const handleCancel = () => {
    console.log('Task form cancelled');
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <TaskForm
        subjects={mockSubjects}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </div>
  );
}