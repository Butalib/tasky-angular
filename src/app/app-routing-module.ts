import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuardGuard } from './core/guard/auth-guard-guard';
import { guestGuard } from './core/guard/auth-gust-guard';

const routes: Routes = [

  {
    path: '',
    redirectTo: 'tasks',
    pathMatch: 'full'
  },
  {
    path: 'auth',
    canActivate: [guestGuard],
    loadChildren: () => import('./modules/auth/auth-module').then(m => m.AuthModule)
  }
  ,
  {
    path: 'users',
    loadChildren: () => import('./modules/user/users-module').then(m => m.UsersModule)
  },
  {
    path: 'tasks',
    canActivate: [authGuardGuard],
    loadChildren: () => import('./modules/tasks/tasks-module').then(m => m.TasksModule)
  }
  ,
  {
    path: '**',
    redirectTo: 'tasks',
    pathMatch: 'full'
  }
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { 




}
