import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClient,HttpClientModule } from '@angular/common/http';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-reactive-form',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,HttpClientModule],
  templateUrl: './reactive-form.component.html',
  styleUrl: './reactive-form.component.css'
})
export class ReactiveFormComponent {
  userForm: FormGroup;
  constructor(private fb: FormBuilder,private http:HttpClient){
    this.userForm = this.fb.group({
      name: ['',Validators.required],
      email: ['', [Validators.required, Validators.email]],
      age: ['']
    });
  }
  private apiUrl = 'https://microsoftedge.github.io/Demos/json-dummy-data/64KB.json';
ngOnInit(){
this.getData().subscribe((data)=>{
  // console.log("data",data)
  try{
    console.log("data",data)
  } catch (error){
    console.log("error",error)
  }
  
})
}
getData(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
   onSubmit(){
    if(this.userForm.valid){
      console.log(this.userForm.value);
      alert("Form submitted successfully")
    }
  }

}
