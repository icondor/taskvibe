import { taskApi } from './api';

// Mock axios
jest.mock('axios', () => ({
  default: {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
    create: jest.fn(() => ({
      get: jest.fn(),
      post: jest.fn(),
      put: jest.fn(),
      delete: jest.fn()
    }))
  },
  create: jest.fn(() => ({
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn()
  }))
}));

describe('API Service', () => {
  let mockAxios: any;

  beforeEach(() => {
    jest.clearAllMocks();
    mockAxios = require('axios').default;
  });

  test('taskApi.getAllTasks should call correct endpoint', async () => {
    mockAxios.get.mockResolvedValue({ data: [] });

    await taskApi.getAllTasks();

    expect(mockAxios.get).toHaveBeenCalledWith('/tasks');
  });

  test('taskApi.getTask should call correct endpoint', async () => {
    mockAxios.get.mockResolvedValue({ data: {} });

    await taskApi.getTask(1);

    expect(mockAxios.get).toHaveBeenCalledWith('/tasks/1');
  });

  test('taskApi.createTask should call correct endpoint', async () => {
    mockAxios.post.mockResolvedValue({ data: {} });

    const task = { task: 'Test task' };
    await taskApi.createTask(task);

    expect(mockAxios.post).toHaveBeenCalledWith('/tasks', task);
  });

  test('taskApi.updateTask should call correct endpoint', async () => {
    mockAxios.put.mockResolvedValue({ data: {} });

    const task = { id: 1, task: 'Updated task' };
    await taskApi.updateTask(1, task);

    expect(mockAxios.put).toHaveBeenCalledWith('/tasks/1', task);
  });

  test('taskApi.deleteTask should call correct endpoint', async () => {
    mockAxios.delete.mockResolvedValue({ data: {} });

    await taskApi.deleteTask(1);

    expect(mockAxios.delete).toHaveBeenCalledWith('/tasks/1');
  });
});
