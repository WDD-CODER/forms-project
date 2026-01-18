import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app-root/app';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FirstForm } from './components/first-form/first-form';
import { SecondForm } from './components/second-form/second-form';
import { AppHeader } from './components/app-header/app-header';

@NgModule({
  declarations: [
    App,
    FirstForm,
    SecondForm,
    AppHeader
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
