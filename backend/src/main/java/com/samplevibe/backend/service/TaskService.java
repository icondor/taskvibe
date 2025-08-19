package com.samplevibe.backend.service;

import com.samplevibe.backend.entity.Task;
import com.samplevibe.backend.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class TaskService {
    
    private final TaskRepository taskRepository;
    
    @Autowired
    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }
    
    public List<Task> getAllTasks() {
        return taskRepository.findAllOrderByDueDateAsc();
    }
    
    public Optional<Task> getTaskById(Long id) {
        return taskRepository.findById(id);
    }
    
    public Task createTask(Task task) {
        return taskRepository.save(task);
    }
    
    public Task updateTask(Long id, Task taskDetails) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));
        
        task.setTask(taskDetails.getTask());
        task.setDueDate(taskDetails.getDueDate());
        
        return taskRepository.save(task);
    }
    
    public void deleteTask(Long id) {
        if (!taskRepository.existsById(id)) {
            throw new RuntimeException("Task not found with id: " + id);
        }
        taskRepository.deleteById(id);
    }
    
    public List<Task> searchTasks(String keyword) {
        return taskRepository.findByTaskOrDueDateContaining(keyword);
    }
    
    public List<Task> searchTasksByDescription(String taskDescription) {
        return taskRepository.findByTaskContainingIgnoreCase(taskDescription);
    }
    
    public List<Task> getTasksWithDueDate() {
        return taskRepository.findByDueDateIsNotNull();
    }
    
    public List<Task> getTasksWithoutDueDate() {
        return taskRepository.findByDueDateIsNull();
    }
    
    public List<Task> getOverdueTasks() {
        return taskRepository.findOverdueTasks(LocalDateTime.now());
    }
    
    public List<Task> getTasksDueBefore(LocalDateTime date) {
        return taskRepository.findByDueDateBefore(date);
    }
    
    public List<Task> getTasksDueBetween(LocalDateTime startDate, LocalDateTime endDate) {
        return taskRepository.findByDueDateBetween(startDate, endDate);
    }
}
