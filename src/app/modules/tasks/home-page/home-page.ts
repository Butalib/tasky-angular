import { Component, signal, effect } from '@angular/core';
import { ITask } from '../../../core/interfaces/tasks';
import { TaskService } from '../../../core/services/task-services/task-service';

@Component({
  selector: 'app-home-page',
  standalone: false,
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {
  //page local state
  constructor(
    private taskService: TaskService
  ) { }
  modelMode = signal<'add' | 'edit'>('add');
  isOpenModel = signal(false);
  selectedTask = signal<ITask | null>(null);
  isDeleteModelHome = signal(false);
  searchTerm = signal('');
  clearSearchTrigger = signal(false);
  statusFilter = signal<'all' | 'pending' | 'done'>('all');
 
  onSearchChange(value: string) {
    this.searchTerm.set(value);
  }

  onFilterChange(value: 'all' | 'pending' | 'done') {
    this.statusFilter.set(value);
  }
  toggleTask(task: ITask) {
    this.taskService.updateTask(task).subscribe();
  }
  openModel() {
    this.modelMode.set('add');
    this.selectedTask.set(null);
    this.isOpenModel.set(true);
    this.clearSearch();
  }
  closeModel() {
    this.clearSearch();
    this.isOpenModel.set(false);
    this.selectedTask.set(null);
    this.modelMode.set('add');

  }
  onEditTask(task: ITask) {
    this.selectedTask.set(task);
    this.modelMode.set('edit');
    this.isOpenModel.set(true);
  }
  openDeleteModelHome(task: ITask) {
    this.selectedTask.set(task);
    this.isDeleteModelHome.set(true);
  }
  closeDeleteModelHome() {
    this.isDeleteModelHome.set(false);
  }
  clearSearch() {
    this.searchTerm.set('');
    this.clearSearchTrigger.set(!this.clearSearchTrigger());

  }
}
