import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { ListProvider } from './list-provider/list-provider';
import { ArticleComponent } from './article/article';
import { AddProvider } from './add-provider/add-provider';
import { UpdateProvider } from './update-provider/update-provider';
import { Login } from './login/login';
import { Logout } from './logout/logout';
import { AuthGuard } from './services/auth-guard';

const routes: Routes = [
{
  path:"users",
  component: Home,
    canActivate: [AuthGuard]
},
{
  path:"providers",
  component: ListProvider,
    canActivate: [AuthGuard]
},
{
  path:"articles",
  component: ArticleComponent,
    canActivate: [AuthGuard]
},
{
  path:"addProvider",
  component: AddProvider,
    canActivate: [AuthGuard]
},
{
  path:"updateProvider/:id",
  component: UpdateProvider,
    canActivate: [AuthGuard]
},
  {
    path: 'login',
    component: Login
  },
  { 
    path: 'logout', 
    component: Logout,
    canActivate: [AuthGuard]
  },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
