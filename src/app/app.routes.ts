import { Routes } from '@angular/router';
import { TemplateFormComponent } from './template-form/template-form.component';
import { ReactiveFormComponent } from './reactive-form/reactive-form.component';
import { ExamplesComponent } from './examples/examples.component';
import { CustomvalidateComponent } from './customvalidate/customvalidate.component';


export const routes: Routes = [
    { path: 'template-form', component: TemplateFormComponent },
    { path: 'reactive-form', component: ReactiveFormComponent },
    { path: 'examples', component: ExamplesComponent },
    { path: 'customvalidate', component: CustomvalidateComponent },
    // { path: '', redirectTo: 'reactive-form', pathMatch: 'full' }
];
