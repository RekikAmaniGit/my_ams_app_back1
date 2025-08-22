import { Provider } from '../../models';
import { Component, OnInit } from '@angular/core';
import { Users } from '../services/users';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit{

    listUsers = new BehaviorSubject<any | null>(null);

  constructor(private userService: Users){

  }
  ngOnInit(): void {
    this.userService.getUser().subscribe({
      next: (data:any) => {
        console.log(data);
        this.listUsers.next(data);
      },
      error: (err) => {
        console.log(err);

      }
    }
    );
  }

  tabProviders: Provider[] = [{id:1, name:"samsung",email:"si@gmail.com",address:"adresss"},{id:2, name:"sams2ung",email:"s2i@gmail.com",address:"a2dresss"}];
  

}
