import { Component, input, output , effect, signal} from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { TaskService } from '../../../../core/services/task-services/task-service';
import { ITask } from '../../../../core/interfaces/tasks';


@Component({
  selector: 'app-add-edit-model',
  standalone: false,
  templateUrl: './add-edit-model.html',
  styleUrl: './add-edit-model.scss',
})
export class AddEditModel {
  
  isOpen = input.required<boolean>();
  close = output<void>();
  selectedTask = input<ITask | null>(null);
  mode = input<'add' | 'edit'>('add');
  
  constructor(
    private fb: FormBuilder,
    private taskService: TaskService
  ) {
      effect(() => {
        const task = this.selectedTask();
        if (task) {
          this.taskForm.patchValue({
            title: task.title,
            description: task.description,
          });
        } else {
          this.taskForm.reset();
        }
      });
  }
  onClose() {
    this.resetForm();
    this.close.emit();
}
  resetForm() {
    this.taskForm.reset();
  }
  taskForm!: FormGroup;
  ngOnInit(): void {
    this.createForm(); 
  }
  createForm() {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required]],
      description: ['', [Validators.required]],
    });
  }

onSubmit() {
    
  //clear form 
  const taskData = this.taskForm.value;
  if (this.taskForm.invalid) {
    return;
  }
  if (this.mode() === 'edit' && this.selectedTask()) {
    const updatedTask: ITask = {
      ...this.selectedTask()!,
      title: taskData.title,
      description: taskData.description,
    };


    this.taskService.updateTask(updatedTask).subscribe({
      next: () => {
        this.close.emit();
        this.taskForm.reset();
      },
      error: (error) => {
        console.error(error);
      }
    });
    return;
  }
  // Add new task
  const newTask: ITask = {
  title: taskData.title,
  description: taskData.description,
  completed: false
} as ITask;

this.taskService.addTask(newTask).subscribe({
  next: () => {
    this.close.emit();
    this.taskForm.reset();
  },
  error: (error) => {
    console.error(error);
  }
});
} 
}
