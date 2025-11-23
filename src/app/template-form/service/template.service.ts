import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class TemplateService {

  constructor(private http:HttpClient) { }
private apiUrl = 'https://microsoftedge.github.io/Demos/json-dummy-data/64KB.json';
  getdata(): Observable<any>{
    return this.http.get(this.apiUrl)
  }
}
