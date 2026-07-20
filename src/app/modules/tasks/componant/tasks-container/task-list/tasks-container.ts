import { Component, signal, OnInit, output, DestroyRef, input, computed } from '@angular/core';
import { ITask } from '../../../../../core/interfaces/tasks';
import { TaskService } from '../../../../../core/services/task-services/task-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
@Component({
  selector: 'app-tasks-container',
  standalone: false,
  templateUrl: './tasks-container.html',
  styleUrl: './tasks-container.scss',
})
export class TasksContainer implements OnInit {
  constructor(
    private taskService: TaskService,
    private destroyRef: DestroyRef
  ) { }
  tasks = signal<ITask[]>([]);
  editTask = output<ITask>();
  deleteTaskContainer = output<ITask>();
  toggleTask = output<ITask>();
  searchTerm = input('');
  statusFilter = input<'all' | 'pending' | 'done'>('all');
  onToggleTask(task: ITask) {
    this.toggleTask.emit(task);
  }
  visibleTasks = computed(() => {
    let result = this.tasks();
    // Search
    if (this.searchTerm().trim()) {
      const keyword = this.searchTerm().toLowerCase();
      result = result.filter(task =>
        task.title.toLowerCase().includes(keyword) ||
        task.description!.toLowerCase().includes(keyword)
      );
    }
    // Filter
    switch (this.statusFilter()) {
      case 'pending':
        result = result.filter(task => !task.completed);
        break;
      case 'done':
        result = result.filter(task => task.completed);
        break;
    }
    return result;
  });
  onEditTask(task: ITask) {
    this.editTask.emit(task);
  }
  onDeleteTaskContainer(task: ITask) {
    this.deleteTaskContainer.emit(task);
  }
  ngOnInit() {
    this.taskService.loadTasks();
    this.taskService.tasks$
      .pipe(
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(tasks => {
        this.tasks.set(tasks);
      });
  }
}
