import { BehaviorSubject } from 'rxjs';
import { ProvidersService } from './../services/providers-service';
import { Component, OnInit } from '@angular/core';
import { Provider } from '../../models';
import { Router } from '@angular/router';

@Component({
  selector: 'app-list-provider',
  standalone: false,
  templateUrl: './list-provider.html',
  styleUrl: './list-provider.css'
})
export class ListProvider implements OnInit {

  constructor(private providerServ: ProvidersService, private router: Router){

  }

  deleteProvider(providerId: number) {
this.providerServ.deleteProvider(providerId).subscribe({
  next: (data:any) => {
    this.loadProviders();
  },
  error:(err) => {
    console.log(err);
  }
})
}

updateProvider(id: number) {
this.router.navigate(['updateProvider',id])
}
  
  listprovider = new BehaviorSubject<Provider[]|null>(null);

  ngOnInit(): void {
this.loadProviders();
  }

  loadProviders(){
    this.providerServ.getProviders().subscribe({
    next: (data:any) => {
      console.log(data);
    this.listprovider.next(data);
    },
    error: (err) => {
      console.log(err);
      
    }
  })
  }


}
