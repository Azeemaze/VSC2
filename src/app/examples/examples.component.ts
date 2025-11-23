import { Component } from '@angular/core';
import { Pipe, PipeTransform } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { CapitalizePipe } from './capitalized.pipe';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from './filter.pipe';
import { PureFilterPipe } from './pure.pipe';
import { ImpureFilterPipe } from './impure.pipe'


@Component({
  selector: 'app-examples',
  standalone: true,
  imports: [CommonModule,CapitalizePipe,FilterPipe,FormsModule,PureFilterPipe,ImpureFilterPipe],
  templateUrl: './examples.component.html',
  styleUrl: './examples.component.css'
})
export class ExamplesComponent {
// user="azeem"
user = { name: 'azeem',
  hello: 'HELLO',
 date: new Date('2025-01-28'),
 currency:500
 };
 name = "azeem";
 items = [
  "Apple",
  "Banana",
  "Orange",
  "Grapes",
  "Pineapple",
  "Watermelon",
  "Mango",
  "Strawberry"
];

fruits = 
[
  "Apple",
  "Banana",
  "Orange",
  "Grapes",
  "Pineapple",
  "Watermelon",
  "Mango",
  "Strawberry"
];

fruits1 = [
  "Apple",
  "Banana",
  "Orange",
  "Grapes",
  "Pineapple",
  "Watermelon",
  "Mango",
  "Strawberry"
];
searchText = "";
searchText1 = "";
searchText2 = "";

}
