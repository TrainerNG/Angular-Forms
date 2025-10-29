import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-simple-reactive-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './simple-reactive-form.html',
  styleUrls: ['./simple-reactive-form.css']
})
export class SimpleReactiveFormComponent implements OnInit {
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      country: ['']
    });
  }

  get nameControl() {
    return this.form.get('name')!;
  }

  get emailControl() {
    return this.form.get('email')!;
  }

  get countryControl() {
    return this.form.get('country')!;
  }

  // Country options for dropdown
  countries = [
    { value: '', label: 'Select Country' },
    { value: 'us', label: 'United States' },
    { value: 'ca', label: 'Canada' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'au', label: 'Australia' }
  ];

  // States for each country (for demonstration)
  states: { [key: string]: string[] } = {
    us: ['California', 'Texas', 'New York', 'Florida'],
    ca: ['Ontario', 'Quebec', 'British Columbia', 'Alberta'],
    uk: ['England', 'Scotland', 'Wales', 'Northern Ireland'],
    au: ['New South Wales', 'Victoria', 'Queensland', 'Western Australia']
  };

  selectedStates: string[] = [];

  ngOnInit() {
    // Use valueChanges to update states when country changes
    this.countryControl.valueChanges.subscribe(country => {
      this.selectedStates = this.states[country] || [];
      console.log('Country changed to:', country);
      console.log('Available states:', this.selectedStates);
    });
  }

  onSubmit() {
    console.log('Simple Reactive Form Submitted', this.form.value);
    alert('Submitted: ' + JSON.stringify(this.form.value));
  }
}
