import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.css']
})
export class UserDetailComponent {
userID: number | null = null;
user: any
constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params=>{
      this.userID = Number(params.get('id'));
      if (this.userID) {
        this.userData(this.userID);
      }
    });
    
  }

  userData(id: number) {
    const details = [
      { id: 1, name: 'Alice', email: 'alice@example.com', role: 'Admin' },
      { id: 2, name: 'Bob', email: 'bob@example.com', role: 'Editor' },
      { id: 3, name: 'Charlie', email: 'charlie@example.com', role: 'Viewer' }
    ];
  this.user = details.find(user => user.id === id);}
}
