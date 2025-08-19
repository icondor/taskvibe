package com.samplevibe.backend.repository;

import com.samplevibe.backend.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    
    List<Task> findByTaskContainingIgnoreCase(String task);
    
    List<Task> findByDueDateBefore(LocalDateTime date);
    
    List<Task> findByDueDateBetween(LocalDateTime startDate, LocalDateTime endDate);
    
    List<Task> findByDueDateIsNull();
    
    List<Task> findByDueDateIsNotNull();
    
    @Query("SELECT t FROM Task t WHERE t.task LIKE %:keyword% OR (t.dueDate IS NOT NULL AND CAST(t.dueDate AS string) LIKE %:keyword%)")
    List<Task> findByTaskOrDueDateContaining(@Param("keyword") String keyword);
    
    @Query("SELECT t FROM Task t ORDER BY t.dueDate ASC NULLS LAST")
    List<Task> findAllOrderByDueDateAsc();
    
    @Query("SELECT t FROM Task t WHERE t.dueDate IS NOT NULL AND t.dueDate < :now ORDER BY t.dueDate ASC")
    List<Task> findOverdueTasks(@Param("now") LocalDateTime now);
}
