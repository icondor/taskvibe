import { Task, TaskFormData } from './Task';

describe('Task Types', () => {
  test('Task interface should have correct structure', () => {
    const task: Task = {
      id: 1,
      task: 'Test task',
      dueDate: '2024-01-15T14:30:00',
      createdAt: '2024-01-10T10:00:00',
      updatedAt: '2024-01-10T10:00:00'
    };

    expect(task.id).toBe(1);
    expect(task.task).toBe('Test task');
    expect(task.dueDate).toBe('2024-01-15T14:30:00');
    expect(task.createdAt).toBe('2024-01-10T10:00:00');
    expect(task.updatedAt).toBe('2024-01-10T10:00:00');
  });

  test('TaskFormData interface should have correct structure', () => {
    const taskFormData: TaskFormData = {
      task: 'New task',
      dueDate: '2024-01-20T15:00:00'
    };

    expect(taskFormData.task).toBe('New task');
    expect(taskFormData.dueDate).toBe('2024-01-20T15:00:00');
  });

  test('TaskFormData should work without dueDate', () => {
    const taskFormData: TaskFormData = {
      task: 'Task without due date'
    };

    expect(taskFormData.task).toBe('Task without due date');
    expect(taskFormData.dueDate).toBeUndefined();
  });
});
