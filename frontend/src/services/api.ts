import axios from 'axios';
import { Task, ApiResponse } from '../types/Task';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const taskApi = {
    // Get all tasks
    getAllTasks: async (): Promise<Task[]> => {
        const response = await api.get<Task[]>('/tasks');
        return response.data;
    },

    // Get task by ID
    getTaskById: async (id: number): Promise<Task> => {
        const response = await api.get<Task>(`/tasks/${id}`);
        return response.data;
    },

    // Create new task
    createTask: async (task: Task): Promise<Task> => {
        const response = await api.post<Task>('/tasks', task);
        return response.data;
    },

    // Update task
    updateTask: async (id: number, task: Task): Promise<Task> => {
        const response = await api.put<Task>(`/tasks/${id}`, task);
        return response.data;
    },

    // Delete task
    deleteTask: async (id: number): Promise<string> => {
        const response = await api.delete<ApiResponse<string>>(`/tasks/${id}`);
        return response.data.message || 'Task deleted successfully';
    },

    // Search tasks by keyword
    searchTasks: async (keyword: string): Promise<Task[]> => {
        const response = await api.get<Task[]>(`/tasks/search?keyword=${encodeURIComponent(keyword)}`);
        return response.data;
    },

    // Search tasks by description
    searchTasksByDescription: async (description: string): Promise<Task[]> => {
        const response = await api.get<Task[]>(`/tasks/search/description?description=${encodeURIComponent(description)}`);
        return response.data;
    },

    // Get tasks with due date
    getTasksWithDueDate: async (): Promise<Task[]> => {
        const response = await api.get<Task[]>('/tasks/with-due-date');
        return response.data;
    },

    // Get tasks without due date
    getTasksWithoutDueDate: async (): Promise<Task[]> => {
        const response = await api.get<Task[]>('/tasks/without-due-date');
        return response.data;
    },

    // Get overdue tasks
    getOverdueTasks: async (): Promise<Task[]> => {
        const response = await api.get<Task[]>('/tasks/overdue');
        return response.data;
    },

    // Health check
    healthCheck: async (): Promise<string> => {
        const response = await api.get<string>('/tasks/health');
        return response.data;
    },
};

export default api;
