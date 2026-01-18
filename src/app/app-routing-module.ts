import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FirstForm } from './components/first-form/first-form';
import { SecondForm } from './components/second-form/second-form';

const routes: Routes = [
  { path:'first-form', component: FirstForm },
  { path:'second-form', component: SecondForm }
];

@NgModule({
  imports: [RouterModule.forRoot(routes ,  {useHash: true})],
  exports: [RouterModule]
})
export class AppRoutingModule {


}
