import { Component } from '@angular/core';
import { FormsModule,NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TemplateService } from './service/template.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-template-form',
  standalone: true,
  imports: [CommonModule,FormsModule,HttpClientModule],
  templateUrl: './template-form.component.html',
  styleUrl: './template-form.component.css'
})
export class TemplateFormComponent {
  constructor(private service:TemplateService){

  }

  userData:any
  ngOnInit(){
    this.service.getdata().subscribe((data)=>{
      try{
        console.log("tempdata",data)
        this.userData = data
      } catch(error){
        console.log("catcherror",data)
      }
    })
  }
  user = {
    name: '',
    email: '',
    age: null
  };
  onSubmit(form: NgForm) {
    if (form.valid) {
      console.log(form.value);
      alert('Form submitted successfully!');
    }
  }
}
