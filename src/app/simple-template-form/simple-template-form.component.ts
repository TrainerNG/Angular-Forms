import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-simple-template-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './simple-template-form.html',
  styleUrls: ['./simple-template-form.css']
})
export class SimpleTemplateFormComponent {

  onSubmit(form: any) {
    console.log(form);
    alert('Submitted: ' + JSON.stringify(form.value));
  }
}
