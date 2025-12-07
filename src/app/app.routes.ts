import { Routes } from '@angular/router';
import { CourseDetails } from './pages/course-details/course-details';

export const routes: Routes = [
  { path: '', redirectTo: 'course-details', pathMatch: 'full' },
  { path: 'course-details', component: CourseDetails }
];


