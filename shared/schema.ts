import { z } from "zod";

// Subject schema
export const subjectSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Subject name is required"),
  color: z.enum(["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"]),
  description: z.string().optional(),
});

// Task schema
export const taskSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "Task title is required"),
  description: z.string().optional(),
  subjectId: z.string(),
  priority: z.enum(["low", "medium", "high"]),
  status: z.enum(["pending", "in-progress", "completed"]),
  dueDate: z.string(), // ISO date string
  estimatedDuration: z.number().min(1), // in minutes
  actualDuration: z.number().optional(), // in minutes
  createdAt: z.string(),
  completedAt: z.string().optional(),
});

// Study Goal schema
export const studyGoalSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "Goal title is required"),
  description: z.string().optional(),
  targetDate: z.string(), // ISO date string
  progress: z.number().min(0).max(100), // percentage
  status: z.enum(["active", "completed", "paused"]),
  relatedTasks: z.array(z.string()), // task IDs
  createdAt: z.string(),
});

// Study Session schema
export const studySessionSchema = z.object({
  id: z.string(),
  taskId: z.string(),
  startTime: z.string(), // ISO date string
  endTime: z.string().optional(), // ISO date string
  duration: z.number(), // in minutes
  notes: z.string().optional(),
  effectiveness: z.number().min(1).max(5).optional(), // 1-5 rating
  createdAt: z.string(),
});

// Insert schemas
export const insertSubjectSchema = subjectSchema.omit({ id: true });
export const insertTaskSchema = taskSchema.omit({ id: true, createdAt: true });
export const insertStudyGoalSchema = studyGoalSchema.omit({ id: true, createdAt: true });
export const insertStudySessionSchema = studySessionSchema.omit({ id: true, createdAt: true });

// Types
export type Subject = z.infer<typeof subjectSchema>;
export type Task = z.infer<typeof taskSchema>;
export type StudyGoal = z.infer<typeof studyGoalSchema>;
export type StudySession = z.infer<typeof studySessionSchema>;

export type InsertSubject = z.infer<typeof insertSubjectSchema>;
export type InsertTask = z.infer<typeof insertTaskSchema>;
export type InsertStudyGoal = z.infer<typeof insertStudyGoalSchema>;
export type InsertStudySession = z.infer<typeof insertStudySessionSchema>;

// Priority and status options for forms
export const PRIORITY_OPTIONS = [
  { value: "low", label: "Low", color: "chart-2" },
  { value: "medium", label: "Medium", color: "chart-3" },
  { value: "high", label: "High", color: "destructive" },
] as const;

export const STATUS_OPTIONS = [
  { value: "pending", label: "Pending", color: "muted" },
  { value: "in-progress", label: "In Progress", color: "chart-3" },
  { value: "completed", label: "Completed", color: "chart-2" },
] as const;

export const SUBJECT_COLORS = [
  { value: "chart-1", label: "Blue", color: "chart-1" },
  { value: "chart-2", label: "Green", color: "chart-2" },
  { value: "chart-3", label: "Orange", color: "chart-3" },
  { value: "chart-4", label: "Purple", color: "chart-4" },
  { value: "chart-5", label: "Cyan", color: "chart-5" },
] as const;