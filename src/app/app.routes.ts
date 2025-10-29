import { Routes } from '@angular/router';
import { SimpleTemplateFormComponent } from './simple-template-form/simple-template-form.component';
import { SimpleReactiveFormComponent } from './simple-reactive-form/simple-reactive-form.component';
import { AdvancedTemplateFormComponent } from './advanced-template-form/advanced-template-form.component';
import { AdvancedReactiveFormComponent } from './advanced-reactive-form/advanced-reactive-form.component';

export const routes: Routes = [
  { path: '', redirectTo: '/simple-template', pathMatch: 'full' },
  { path: 'simple-template', component: SimpleTemplateFormComponent },
  { path: 'simple-reactive', component: SimpleReactiveFormComponent },
  { path: 'advanced-template', component: AdvancedTemplateFormComponent },
  { path: 'advanced-reactive', component: AdvancedReactiveFormComponent },
];
