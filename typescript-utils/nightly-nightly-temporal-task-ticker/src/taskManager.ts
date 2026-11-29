import * as fs from 'fs-extra';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { v4 as uuidv4 } from 'uuid';
import { TemporalTask, TaskStatus, TaskWithStatus } from './types';

dayjs.extend(customParseFormat);

const TASKS_FILE = 'tasks.json';
const IMMINENT_DAYS_THRESHOLD = 7; // Tasks due within 7 days are 'Imminent'

export class TaskManager {
  private tasks: TemporalTask[] = [];
  private filePath: string;
  private currentDate: dayjs.Dayjs; // For testing, can be set

  constructor(basePath: string = './data', currentDate?: string) {
    this.filePath = `${basePath}/${TASKS_FILE}`;
    this.currentDate = currentDate ? dayjs(currentDate, 'YYYY-MM-DD') : dayjs();
    this.loadTasks();
  }

  private loadTasks(): void {
    try {
      if (fs.existsSync(this.filePath)) {
        const data = fs.readFileSync(this.filePath, 'utf8');
        this.tasks = JSON.parse(data);
      } else {
        // Ensure the directory exists if the file doesn't
        fs.ensureFileSync(this.filePath);
        this.tasks = [];
      }
    } catch (error) {
      console.error(`Error loading tasks from ${this.filePath}:`, error);
      this.tasks = [];
    }
  }

  private saveTasks(): void {
    try {
      fs.ensureFileSync(this.filePath); // Ensure file and its directory exist
      fs.writeFileSync(this.filePath, JSON.stringify(this.tasks, null, 2), 'utf8');
    } catch (error) {
      console.error(`Error saving tasks to ${this.filePath}:`, error);
    }
  }

  public addTask(name: string, dueDate: string, description?: string): TemporalTask {
    if (!dayjs(dueDate, 'YYYY-MM-DD', true).isValid()) {
      throw new Error('Invalid due date format. Please use YYYY-MM-DD.');
    }

    const newTask: TemporalTask = {
      id: uuidv4(),
      name,
      dueDate,
      description,
    };
    this.tasks.push(newTask);
    this.saveTasks();
    return newTask;
  }

  public removeTask(id: string): boolean {
    const initialLength = this.tasks.length;
    this.tasks = this.tasks.filter(task => task.id !== id);
    if (this.tasks.length < initialLength) {
      this.saveTasks();
      return true;
    }
    return false;
  }

  public getTaskStatus(task: TemporalTask): TaskStatus {
    const due = dayjs(task.dueDate, 'YYYY-MM-DD');
    const diffDays = due.diff(this.currentDate, 'day');

    if (diffDays < 0) {
      return 'Echoing'; // Overdue
    } else if (diffDays <= IMMINENT_DAYS_THRESHOLD) {
      return 'Imminent'; // Due soon
    } else {
      return 'Stable'; // Far in the future
    }
  }

  public listTasks(): TaskWithStatus[] {
    return this.tasks.map(task => ({
      ...task,
      status: this.getTaskStatus(task),
    }));
  }

  public getTaskById(id: string): TaskWithStatus | undefined {
    const task = this.tasks.find(t => t.id === id);
    return task ? { ...task, status: this.getTaskStatus(task) } : undefined;
  }
}
