import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CustomvalidateComponent } from './customvalidate.component';
import { CommonModule } from '@angular/common';

describe('CustomvalidateComponent', () => {
  let component: CustomvalidateComponent;
  let fixture: ComponentFixture<CustomvalidateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomvalidateComponent, ReactiveFormsModule, CommonModule]
    }).compileComponents();

    fixture = TestBed.createComponent(CustomvalidateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // 1️⃣ Form should create
  it('should create the form', () => {
    expect(component.myForm).toBeTruthy();
  });

  // 2️⃣ Email required validator
  it('should mark email as required', () => {
    const email = component.myForm.get('email');
    email?.setValue('');
    expect(email?.errors?.['required']).toBeTruthy();
  });

  // 3️⃣ Email pattern validator
  it('should validate email pattern', () => {
    const email = component.myForm.get('email');
    email?.setValue('invalid-email');
    expect(email?.errors?.['pattern']).toBeTruthy();
  });

  // 4️⃣ Custom Age Validator
  it('should validate age > 18', () => {
    const age = component.myForm.get('age');
    age?.setValue(15);
    expect(age?.errors?.['invalidAge']).toBeTruthy();

    age?.setValue(25);
    expect(age?.errors).toBeNull();
  });

  // 5️⃣ Full form validation
  it('should make form valid when all fields are correct', () => {
    component.myForm.setValue({
      name: 'John',
      email: 'john@test.com',
      age: 25
    });

    expect(component.myForm.valid).toBeTrue();
  });

  // 6️⃣ onSubmit() should be called
  it('should call onSubmit() and log form value', () => {
    spyOn(console, 'log');

    component.myForm.setValue({
      name: 'Azeem',
      email: 'azeem@test.com',
      age: 22
    });

    component.onSubmit();

    expect(console.log).toHaveBeenCalledWith(component.myForm.value);
  });
});
