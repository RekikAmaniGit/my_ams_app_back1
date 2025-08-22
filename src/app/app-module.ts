import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { AddIngPipe } from './pipes/add-ing-pipe';
import { HttpClientModule, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { ListProvider } from './list-provider/list-provider';
import { Navbar } from './navbar/navbar';
import { ArticleComponent } from './article/article';
import { AddProvider } from './add-provider/add-provider';
import { FormsModule } from '@angular/forms';
import { UpdateProvider } from './update-provider/update-provider';
import { Login } from './login/login';
import { Logout } from './logout/logout';


@NgModule({
  declarations: [
    App,
    Home,
    AddIngPipe,
    ListProvider,
    Navbar,
    ArticleComponent,
    AddProvider,
    UpdateProvider,
    Login,
    Logout
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideHttpClient(withInterceptorsFromDi())
  ],
  bootstrap: [App]
})
export class AppModule { }
