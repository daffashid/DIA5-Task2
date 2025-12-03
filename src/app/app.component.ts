import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'day2';
  show: boolean = false;
  name: string[] = ['Alice', 'Bob', 'Charlie', 'Diana'];

  isError: boolean = false;
  size: number = 14;

  today: Date = new Date();
  price: number = 1500000;
  text: string = "hello angular";
  user: {} = {
    name: "John Doe",
    age: 30
  };
}
