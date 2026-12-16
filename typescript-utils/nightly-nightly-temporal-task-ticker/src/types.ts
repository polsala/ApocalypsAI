export interface TemporalTask {
  id: string;
  name: string;
  dueDate: string; // YYYY-MM-DD
  description?: string;
}

export type TaskStatus = 'Echoing' | 'Imminent' | 'Stable';

export interface TaskWithStatus extends TemporalTask {
  status: TaskStatus;
}
