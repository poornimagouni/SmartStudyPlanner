import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Palette, Trash2, Edit } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Subject, InsertSubject, insertSubjectSchema, SUBJECT_COLORS } from "@shared/schema";

interface SubjectManagerProps {
  subjects: Subject[];
  onCreateSubject: (data: InsertSubject) => void;
  onUpdateSubject: (id: string, data: Partial<Subject>) => void;
  onDeleteSubject: (id: string) => void;
}

export function SubjectManager({ subjects, onCreateSubject, onUpdateSubject, onDeleteSubject }: SubjectManagerProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);

  const form = useForm<InsertSubject>({
    resolver: zodResolver(insertSubjectSchema),
    defaultValues: {
      name: "",
      description: "",
      color: "chart-1",
    },
  });

  const resetForm = () => {
    form.reset({
      name: "",
      description: "",
      color: "chart-1",
    });
    setEditingSubject(null);
  };

  const handleSubmit = (data: InsertSubject) => {
    if (editingSubject) {
      onUpdateSubject(editingSubject.id, data);
    } else {
      onCreateSubject(data);
    }
    
    resetForm();
    setIsDialogOpen(false);
  };

  const handleEdit = (subject: Subject) => {
    setEditingSubject(subject);
    form.reset({
      name: subject.name,
      description: subject.description || "",
      color: subject.color,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (subjectId: string) => {
    if (confirm("Are you sure you want to delete this subject? This action cannot be undone.")) {
      onDeleteSubject(subjectId);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Subjects</CardTitle>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm} data-testid="button-add-subject">
                <Plus className="h-4 w-4 mr-2" />
                Add Subject
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {editingSubject ? "Edit Subject" : "Create New Subject"}
                </DialogTitle>
              </DialogHeader>
              
              <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Subject Name *</Label>
                  <Input
                    id="name"
                    {...form.register("name")}
                    placeholder="e.g., Mathematics, Biology..."
                    data-testid="input-subject-name"
                  />
                  {form.formState.errors.name && (
                    <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    {...form.register("description")}
                    placeholder="Optional description..."
                    rows={3}
                    data-testid="input-subject-description"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Color Theme</Label>
                  <Select
                    value={form.watch("color")}
                    onValueChange={(value: any) => form.setValue("color", value)}
                  >
                    <SelectTrigger data-testid="select-subject-color">
                      <SelectValue placeholder="Select color">
                        <div className="flex items-center gap-2">
                          <div className={`w-4 h-4 rounded-full bg-${form.watch("color")}`} />
                          {SUBJECT_COLORS.find(c => c.value === form.watch("color"))?.label}
                        </div>
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {SUBJECT_COLORS.map((color) => (
                        <SelectItem key={color.value} value={color.value}>
                          <div className="flex items-center gap-2">
                            <div className={`w-4 h-4 rounded-full bg-${color.color}`} />
                            {color.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button type="submit" className="flex-1" data-testid="button-save-subject">
                    {editingSubject ? "Update Subject" : "Create Subject"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>

      <CardContent>
        {subjects.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Palette className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No subjects yet. Create your first subject to get started!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {subjects.map((subject) => (
              <div
                key={subject.id}
                className="flex items-center justify-between p-3 border rounded-lg hover-elevate"
                data-testid={`subject-item-${subject.id}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full bg-${subject.color}`} />
                  <div>
                    <h4 className="font-medium">{subject.name}</h4>
                    {subject.description && (
                      <p className="text-sm text-muted-foreground">{subject.description}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={`bg-${subject.color}/10`}>
                    {SUBJECT_COLORS.find(c => c.value === subject.color)?.label}
                  </Badge>
                  
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleEdit(subject)}
                    data-testid={`button-edit-subject-${subject.id}`}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(subject.id)}
                    data-testid={`button-delete-subject-${subject.id}`}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}