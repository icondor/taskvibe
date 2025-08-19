export interface Task {
    id?: number;
    task: string;
    dueDate?: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface TaskFormData {
    task: string;
    dueDate?: string;
}

export interface ApiResponse<T> {
    data?: T;
    error?: string;
    message?: string;
}
