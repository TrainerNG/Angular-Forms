import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-advanced-template-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './advanced-template-form.html',
  styleUrls: ['./advanced-template-form.css']
})
export class AdvancedTemplateFormComponent {

  onSubmit(form: any) {
    console.log('Advanced Template Form Submitted', form.value);
    alert('Submitted: ' + JSON.stringify(form.value));
  }
}
