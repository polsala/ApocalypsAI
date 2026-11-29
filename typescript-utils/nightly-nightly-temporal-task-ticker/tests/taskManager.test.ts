import { TaskManager } from '../src/taskManager';
import * as fs from 'fs-extra';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
dayjs.extend(customParseFormat);

// Mock rationale: We need to ensure tests are deterministic and offline.
// File system operations (reading/writing tasks.json) are external dependencies.
// By mocking 'fs-extra', we control the data state for each test without
// actually touching the disk, making tests fast and reliable.
jest.mock('fs-extra', () => ({
  existsSync: jest.fn(),
  readFileSync: jest.fn(),
  writeFileSync: jest.fn(),
  ensureFileSync: jest.fn(),
}));

const mockFs = fs as jest.Mocked<typeof fs>;

describe('TaskManager', () => {
  const TEST_DATA_PATH = './test-data';
  const TEST_TASKS_FILE = `${TEST_DATA_PATH}/tasks.json`;

  beforeEach(() => {
    jest.clearAllMocks();
    mockFs.existsSync.mockReturnValue(false); // Assume file doesn't exist by default
    mockFs.readFileSync.mockReturnValue('[]'); // Assume empty array if it exists
    mockFs.writeFileSync.mockImplementation(() => {}); // No-op for writing
    mockFs.ensureFileSync.mockImplementation(() => {}); // No-op for ensuring file
  });

  it('should initialize with no tasks if file does not exist', () => {
    const manager = new TaskManager(TEST_DATA_PATH);
    expect(manager.listTasks()).toEqual([]);
    expect(mockFs.existsSync).toHaveBeenCalledWith(TEST_TASKS_FILE);
    expect(mockFs.readFileSync).not.toHaveBeenCalled(); // Because existsSync returned false
  });

  it('should load tasks from an existing file', () => {
    const mockTasks = [{ id: '1', name: 'Test Task', dueDate: '2024-01-01' }];
    mockFs.existsSync.mockReturnValue(true);
    mockFs.readFileSync.mockReturnValue(JSON.stringify(mockTasks));

    const manager = new TaskManager(TEST_DATA_PATH);
    const tasks = manager.listTasks();
    expect(tasks.length).toBe(1);
    expect(tasks[0].name).toBe('Test Task');
    expect(mockFs.existsSync).toHaveBeenCalledWith(TEST_TASKS_FILE);
    expect(mockFs.readFileSync).toHaveBeenCalledWith(TEST_TASKS_FILE, 'utf8');
  });

  it('should add a new task and save it', () => {
    const manager = new TaskManager(TEST_DATA_PATH);
    const task = manager.addTask('New Task', '2025-01-01', 'A future task');
    expect(task.name).toBe('New Task');
    expect(task.dueDate).toBe('2025-01-01');
    expect(task.description).toBe('A future task');
    expect(mockFs.writeFileSync).toHaveBeenCalledTimes(1);
    const savedData = JSON.parse(mockFs.writeFileSync.mock.calls[0][1]);
    expect(savedData.length).toBe(1);
    expect(savedData[0].name).toBe('New Task');
  });

  it('should throw error for invalid due date format', () => {
    const manager = new TaskManager(TEST_DATA_PATH);
    expect(() => manager.addTask('Bad Date Task', '01-01-2025')).toThrow('Invalid due date format. Please use YYYY-MM-DD.');
  });

  it('should remove an existing task and save changes', () => {
    const mockTasks = [{ id: '123', name: 'Task to Remove', dueDate: '2024-01-01' }];
    mockFs.existsSync.mockReturnValue(true);
    mockFs.readFileSync.mockReturnValue(JSON.stringify(mockTasks));

    const manager = new TaskManager(TEST_DATA_PATH);
    const removed = manager.removeTask('123');
    expect(removed).toBe(true);
    expect(manager.listTasks()).toEqual([]);
    expect(mockFs.writeFileSync).toHaveBeenCalledTimes(1); // Initial load doesn't count as write
    const savedData = JSON.parse(mockFs.writeFileSync.mock.calls[0][1]);
    expect(savedData).toEqual([]);
  });

  it('should return false if task to remove does not exist', () => {
    const mockTasks = [{ id: '123', name: 'Task to Keep', dueDate: '2024-01-01' }];
    mockFs.existsSync.mockReturnValue(true);
    mockFs.readFileSync.mockReturnValue(JSON.stringify(mockTasks));

    const manager = new TaskManager(TEST_DATA_PATH);
    const removed = manager.removeTask('non-existent-id');
    expect(removed).toBe(false);
    expect(manager.listTasks().length).toBe(1);
    expect(mockFs.writeFileSync).not.toHaveBeenCalled(); // No change, so no write
  });

  describe('getTaskStatus', () => {
    it('should return "Echoing" for overdue tasks', () => {
      const manager = new TaskManager(TEST_DATA_PATH, '2024-04-10'); // Current date
      const task = { id: '1', name: 'Overdue', dueDate: '2024-04-01' };
      expect(manager.getTaskStatus(task)).toBe('Echoing');
    });

    it('should return "Imminent" for tasks due within 7 days', () => {
      const manager = new TaskManager(TEST_DATA_PATH, '2024-04-10'); // Current date
      const task1 = { id: '1', name: 'Imminent 1', dueDate: '2024-04-10' }; // Today
      const task2 = { id: '2', name: 'Imminent 2', dueDate: '2024-04-17' }; // 7 days from now
      expect(manager.getTaskStatus(task1)).toBe('Imminent');
      expect(manager.getTaskStatus(task2)).toBe('Imminent');
    });

    it('should return "Stable" for tasks due more than 7 days in the future', () => {
      const manager = new TaskManager(TEST_DATA_PATH, '2024-04-10'); // Current date
      const task = { id: '1', name: 'Stable', dueDate: '2024-04-18' }; // 8 days from now
      expect(manager.getTaskStatus(task)).toBe('Stable');
    });
  });

  it('should list tasks with their correct statuses', () => {
    const mockTasks = [
      { id: '1', name: 'Past Task', dueDate: '2024-04-01' },
      { id: '2', name: 'Today Task', dueDate: '2024-04-10' },
      { id: '3', name: 'Next Week Task', dueDate: '2024-04-17' },
      { id: '4', name: 'Future Task', dueDate: '2024-04-18' },
    ];
    mockFs.existsSync.mockReturnValue(true);
    mockFs.readFileSync.mockReturnValue(JSON.stringify(mockTasks));

    const manager = new TaskManager(TEST_DATA_PATH, '2024-04-10'); // Current date
    const tasksWithStatus = manager.listTasks();

    expect(tasksWithStatus.find(t => t.id === '1')?.status).toBe('Echoing');
    expect(tasksWithStatus.find(t => t.id === '2')?.status).toBe('Imminent');
    expect(tasksWithStatus.find(t => t.id === '3')?.status).toBe('Imminent');
    expect(tasksWithStatus.find(t => t.id === '4')?.status).toBe('Stable');
  });

  it('should get a task by ID with its status', () => {
    const mockTasks = [
      { id: 'abc', name: 'Specific Task', dueDate: '2024-04-15' },
    ];
    mockFs.existsSync.mockReturnValue(true);
    mockFs.readFileSync.mockReturnValue(JSON.stringify(mockTasks));

    const manager = new TaskManager(TEST_DATA_PATH, '2024-04-10');
    const task = manager.getTaskById('abc');
    expect(task).toBeDefined();
    expect(task?.name).toBe('Specific Task');
    expect(task?.status).toBe('Imminent');
  });

  it('should return undefined if task by ID is not found', () => {
    const mockTasks = [
      { id: 'abc', name: 'Specific Task', dueDate: '2024-04-15' },
    ];
    mockFs.existsSync.mockReturnValue(true);
    mockFs.readFileSync.mockReturnValue(JSON.stringify(mockTasks));

    const manager = new TaskManager(TEST_DATA_PATH, '2024-04-10');
    const task = manager.getTaskById('xyz');
    expect(task).toBeUndefined();
  });
});
