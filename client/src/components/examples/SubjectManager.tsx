import { SubjectManager } from '../SubjectManager';
import { Subject, InsertSubject } from '@shared/schema';
import { useState } from 'react';

export default function SubjectManagerExample() {
  // todo: remove mock functionality
  const [mockSubjects, setMockSubjects] = useState<Subject[]>([
    { id: '1', name: 'Mathematics', color: 'chart-4', description: 'Advanced calculus and algebra' },
    { id: '2', name: 'Biology', color: 'chart-2', description: 'Molecular biology and genetics' },
    { id: '3', name: 'History', color: 'chart-3', description: 'World history and civilizations' },
  ]);

  const handleCreateSubject = (data: InsertSubject) => {
    const newSubject: Subject = {
      id: Math.random().toString(36).substr(2, 9),
      ...data,
    };
    setMockSubjects(prev => [...prev, newSubject]);
    console.log('Subject created:', newSubject);
  };

  const handleUpdateSubject = (id: string, data: Partial<Subject>) => {
    setMockSubjects(prev => prev.map(subject => 
      subject.id === id ? { ...subject, ...data } : subject
    ));
    console.log('Subject updated:', id, data);
  };

  const handleDeleteSubject = (id: string) => {
    setMockSubjects(prev => prev.filter(subject => subject.id !== id));
    console.log('Subject deleted:', id);
  };

  return (
    <div className="w-full max-w-2xl">
      <SubjectManager
        subjects={mockSubjects}
        onCreateSubject={handleCreateSubject}
        onUpdateSubject={handleUpdateSubject}
        onDeleteSubject={handleDeleteSubject}
      />
    </div>
  );
}