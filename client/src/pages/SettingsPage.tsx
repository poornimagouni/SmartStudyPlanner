import { useState, useEffect } from "react";
import { Download, Upload, Trash2, Palette, Settings } from "lucide-react";
import { SubjectManager } from "@/components/SubjectManager";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Subject, InsertSubject } from "@shared/schema";
import { LocalStorageManager } from "@/lib/storage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const { toast } = useToast();

  // Load data from localStorage on mount
  useEffect(() => {
    const loadedSubjects = LocalStorageManager.getSubjects();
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

  const handleCreateSubject = (data: InsertSubject) => {
    const newSubject: Subject = {
      id: Math.random().toString(36).substr(2, 9),
      ...data,
    };
    const updatedSubjects = [...subjects, newSubject];
    setSubjects(updatedSubjects);
    LocalStorageManager.saveSubjects(updatedSubjects);
    
    toast({
      title: "Subject created",
      description: `${newSubject.name} has been added to your subjects.`,
    });
  };

  const handleUpdateSubject = (id: string, data: Partial<Subject>) => {
    const updatedSubjects = subjects.map(subject => 
      subject.id === id ? { ...subject, ...data } : subject
    );
    setSubjects(updatedSubjects);
    LocalStorageManager.saveSubjects(updatedSubjects);
    
    toast({
      title: "Subject updated",
      description: "Subject has been successfully updated.",
    });
  };

  const handleDeleteSubject = (id: string) => {
    const subjectToDelete = subjects.find(s => s.id === id);
    const updatedSubjects = subjects.filter(subject => subject.id !== id);
    setSubjects(updatedSubjects);
    LocalStorageManager.saveSubjects(updatedSubjects);
    
    toast({
      title: "Subject deleted",
      description: `${subjectToDelete?.name} has been removed from your subjects.`,
    });
  };

  const handleExportData = () => {
    try {
      const data = LocalStorageManager.exportData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `study-planner-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      toast({
        title: "Data exported",
        description: "Your study planner data has been downloaded as a backup file.",
      });
    } catch (error) {
      toast({
        title: "Export failed",
        description: "There was an error exporting your data. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        const success = LocalStorageManager.importData(data);
        
        if (success) {
          // Reload subjects from updated storage
          setSubjects(LocalStorageManager.getSubjects());
          
          toast({
            title: "Data imported",
            description: "Your study planner data has been successfully imported.",
          });
        } else {
          throw new Error("Invalid data format");
        }
      } catch (error) {
        toast({
          title: "Import failed",
          description: "The file format is invalid or corrupted. Please check the file and try again.",
          variant: "destructive",
        });
      }
    };
    reader.readAsText(file);
    
    // Reset input
    event.target.value = '';
  };

  const handleClearAllData = () => {
    if (confirm("Are you sure you want to clear all data? This action cannot be undone.")) {
      LocalStorageManager.clearAll();
      setSubjects([]);
      
      toast({
        title: "Data cleared",
        description: "All your study planner data has been removed.",
        variant: "destructive",
      });
    }
  };

  const getStorageStats = () => {
    const tasks = LocalStorageManager.getTasks();
    const goals = LocalStorageManager.getGoals();
    const sessions = LocalStorageManager.getSessions();
    
    return {
      tasks: tasks.length,
      subjects: subjects.length,
      goals: goals.length,
      sessions: sessions.length,
    };
  };

  const stats = getStorageStats();

  return (
    <div className="space-y-6" data-testid="page-settings">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Manage your preferences, subjects, and data
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Appearance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5" />
              Appearance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Theme</p>
                <p className="text-sm text-muted-foreground">
                  Switch between light and dark mode
                </p>
              </div>
              <ThemeToggle />
            </div>
          </CardContent>
        </Card>

        {/* Data Statistics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Data Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold">{stats.tasks}</div>
                <div className="text-sm text-muted-foreground">Tasks</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{stats.subjects}</div>
                <div className="text-sm text-muted-foreground">Subjects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{stats.goals}</div>
                <div className="text-sm text-muted-foreground">Goals</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{stats.sessions}</div>
                <div className="text-sm text-muted-foreground">Sessions</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Management */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Data Management</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <Button
                variant="outline"
                onClick={handleExportData}
                data-testid="button-export-data"
              >
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
              
              <Button
                variant="outline"
                onClick={() => document.getElementById('import-file')?.click()}
                data-testid="button-import-data"
              >
                <Upload className="h-4 w-4 mr-2" />
                Import Data
              </Button>
              <input
                id="import-file"
                type="file"
                accept=".json"
                onChange={handleImportData}
                className="hidden"
              />
              
              <Button
                variant="destructive"
                onClick={handleClearAllData}
                data-testid="button-clear-data"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Clear All Data
              </Button>
            </div>
            
            <div className="text-sm text-muted-foreground">
              <p>• Export your data to create a backup file</p>
              <p>• Import previously exported data to restore your information</p>
              <p>• Clear all data will permanently remove everything from local storage</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Separator />

      {/* Subject Management */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Subject Management</h2>
        <SubjectManager
          subjects={subjects}
          onCreateSubject={handleCreateSubject}
          onUpdateSubject={handleUpdateSubject}
          onDeleteSubject={handleDeleteSubject}
        />
      </div>
    </div>
  );
}