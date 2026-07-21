import { Component, signal, OnInit, output, input, computed, ChangeDetectorRef } from '@angular/core';
import { ITask } from '../../../../../core/interfaces/tasks';
import { TaskService } from '../../../../../core/services/task-services/task-service';
import { LoaderSrvice } from '../../../../../core/services/loader-srvices';
@Component({
  selector: 'app-tasks-container',
  standalone: false,
  templateUrl: './tasks-container.html',
  styleUrl: './tasks-container.scss',
})
export class TasksContainer implements OnInit {
  constructor(
    private taskService: TaskService,
    private loadingService: LoaderSrvice,
  ) { }
  tasks = signal<ITask[]>([]);
  editTask = output<ITask>();
  deleteTaskContainer = output<ITask>();
  toggleTask = output<ITask>();
  searchTerm = input('');
  statusFilter = input<'all' | 'pending' | 'done'>('all');
  //view state
  isError = signal(false);
  isEmpty = signal(false);
  isLoading = signal(true);

  showLoadingView() {
    this.loadingService.show();
    this.isLoading.set(true);
    this.isError.set(false);
    this.isEmpty.set(false);
  }

  showErrorView() {
    this.loadingService.hide();
    this.isError.set(true);
    this.isEmpty.set(false);
    this.isLoading.set(false);
  }

  showEmptyView() {
    this.loadingService.hide();
    this.isError.set(false);
    this.isEmpty.set(true);
    this.isLoading.set(false);
  }

  showDataView() {
    this.loadingService.hide();
    this.isError.set(false);
    this.isEmpty.set(false);
    this.isLoading.set(false);  
  }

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
  this.showLoadingView();

  this.taskService.loadTasks().subscribe({
    error: () => this.showErrorView()
  });

  this.taskService.tasks$.subscribe((tasks: ITask[] | null) => {
    
    if (tasks === null) {
      return; 
    }

    this.tasks.set(tasks);

    if (tasks.length === 0) {
      this.showEmptyView(); 
    } else {
      this.showDataView();  
    }
  });
}
}
