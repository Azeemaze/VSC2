import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// ✅ Custom Validator (outside the class)
export function ageValidator(control: any) {
  const value = control.value;
  return value > 18 ? null : { invalidAge: true };
}

@Component({
  selector: 'app-customvalidate',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './customvalidate.component.html',
  styleUrls: ['./customvalidate.component.css']
})
export class CustomvalidateComponent {

  myForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.myForm = this.fb.group({
      name: [''],

      email: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/)
        ]
      ],

      age: ['', ageValidator]   // <-- Working now
    });
  }

  onSubmit() {
    console.log(this.myForm.value);
  }
}
