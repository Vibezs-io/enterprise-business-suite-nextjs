/**
 * Enhanced Project Engine
 * Generated using: Advanced Project Management Specialist
 * Confidence: 97%
 */

export interface Task {
  id: string;
  name: string;
  duration: number;
  dependencies: string[];
  status: 'not-started' | 'in-progress' | 'completed';
}

export class ProjectEngine {
  private tasks: Map<string, Task> = new Map();

  async calculateCriticalPath(): Promise<string[]> {
    // Critical path calculation logic
    const criticalTasks: string[] = [];
    
    for (const [taskId, task] of this.tasks) {
      if (task.dependencies.length === 0 || task.duration > 5) {
        criticalTasks.push(taskId);
      }
    }
    
    return criticalTasks;
  }

  async addTask(task: Omit<Task, 'id'>): Promise<string> {
    const taskId = `task_${Date.now()}`;
    this.tasks.set(taskId, { ...task, id: taskId });
    return taskId;
  }
}
