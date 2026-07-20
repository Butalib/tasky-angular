import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TasksRoutingModule } from './tasks-routing-module';
import { Header } from './componant/header/header';
import { TasksContainer } from './componant/tasks-container/task-list/tasks-container';
import { Task } from './componant/tasks-container/task/task';
import { Profile } from './componant/header/profile/profile';
import { HomePage } from './home-page/home-page';
import { ControlPanal } from './componant/tasks-container/control-panal/control-panal';
import { DeletModel } from './componant/delet-model/delet-model';
import { AddEditModel } from './componant/add-edit-model/add-edit-model';
import { ReactiveFormsModule } from '@angular/forms';
import { StateMangmentModule } from '../ui/state-mangment-module';

@NgModule({
  declarations: [
    Header,
    TasksContainer,
    Task,
    Profile,
    HomePage,
    ControlPanal,
    DeletModel,
    AddEditModel,
  ],
  imports: [CommonModule, TasksRoutingModule , ReactiveFormsModule ,StateMangmentModule ],
})
export class TasksModule {}
