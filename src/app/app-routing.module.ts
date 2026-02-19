import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DoctorDashComponent } from './shared/component/doctor-dash/doctor-dash.component';
import { DoctorSingleCardComponent } from './shared/component/doctor-single-card/doctor-single-card.component';
import { DoctorFormComponent } from './shared/component/doctor-form/doctor-form.component';

const routes: Routes = [
  {
    path: '',
    component: DoctorDashComponent
  },
  {
    path: 'doctor',
    component: DoctorDashComponent
  },
  {
    path: 'doctor/add',
    component: DoctorFormComponent
  },
  {
    path: 'doctor/:id',
    component: DoctorSingleCardComponent
  },
  {
    path: 'doctor/:id/edit',
    component: DoctorFormComponent
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
