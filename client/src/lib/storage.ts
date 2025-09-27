import { Task, Subject, StudyGoal, StudySession } from "@shared/schema";

const STORAGE_KEYS = {
  TASKS: 'study-planner-tasks',
  SUBJECTS: 'study-planner-subjects',
  GOALS: 'study-planner-goals',
  SESSIONS: 'study-planner-sessions',
} as const;

export class LocalStorageManager {
  // Tasks
  static getTasks(): Task[] {
    try {
      const tasks = localStorage.getItem(STORAGE_KEYS.TASKS);
      return tasks ? JSON.parse(tasks) : [];
    } catch {
      return [];
    }
  }

  static saveTasks(tasks: Task[]): void {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  }

  // Subjects
  static getSubjects(): Subject[] {
    try {
      const subjects = localStorage.getItem(STORAGE_KEYS.SUBJECTS);
      return subjects ? JSON.parse(subjects) : [];
    } catch {
      return [];
    }
  }

  static saveSubjects(subjects: Subject[]): void {
    localStorage.setItem(STORAGE_KEYS.SUBJECTS, JSON.stringify(subjects));
  }

  // Goals
  static getGoals(): StudyGoal[] {
    try {
      const goals = localStorage.getItem(STORAGE_KEYS.GOALS);
      return goals ? JSON.parse(goals) : [];
    } catch {
      return [];
    }
  }

  static saveGoals(goals: StudyGoal[]): void {
    localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals));
  }

  // Sessions
  static getSessions(): StudySession[] {
    try {
      const sessions = localStorage.getItem(STORAGE_KEYS.SESSIONS);
      return sessions ? JSON.parse(sessions) : [];
    } catch {
      return [];
    }
  }

  static saveSessions(sessions: StudySession[]): void {
    localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
  }

  // Utility methods
  static clearAll(): void {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  }

  static exportData() {
    return {
      tasks: this.getTasks(),
      subjects: this.getSubjects(),
      goals: this.getGoals(),
      sessions: this.getSessions(),
      exportDate: new Date().toISOString(),
    };
  }

  static importData(data: any): boolean {
    try {
      if (data.tasks) this.saveTasks(data.tasks);
      if (data.subjects) this.saveSubjects(data.subjects);
      if (data.goals) this.saveGoals(data.goals);
      if (data.sessions) this.saveSessions(data.sessions);
      return true;
    } catch {
      return false;
    }
  }
}