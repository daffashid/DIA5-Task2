import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent {
  constructor(private router: Router) { }
  names: any[] = [
    {
      id: 1,
      name: 'Alice'
    },
    {
      id: 2,
      name: 'Bob',
    },
    {
      id: 3,
      name: 'Charlie',
    }
  ];

  viewUserDetail(userId: number) {
    this.router.navigate(['/getUser/user', userId]);
  }
}
