import { ActivatedRoute, Router } from '@angular/router';
import { ProvidersService } from './../services/providers-service';
import { Component, OnInit, Provider, Pipe } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';

@Component({
  selector: 'app-update-provider',
  standalone: false,
  templateUrl: './update-provider.html',
  styleUrl: './update-provider.css'
})
export class UpdateProvider implements OnInit{

  idProvider: any;
  providerName:any;
  providerEmail:any;
  providerAddress:any;

  constructor(private providerService: ProvidersService, private activatedRoute: ActivatedRoute, private router: Router){

}

ngOnInit(): void {
  this.activatedRoute.paramMap.pipe().subscribe( params => {
    this.idProvider =  params.get('id');
    this.getProviderById(this.idProvider);
  
  });

      
  console.log("this.idProvider"+this.idProvider);
  }

provider = new BehaviorSubject<any|null>(null);

getProviderById(idProvider:number){

  console.log("testttt");
this.providerService.getProviderById(idProvider).subscribe({
  next: (data:any) =>{
this.provider.next(data);
            console.log(this.provider.value.name)
            this.providerName = this.provider.value.name;
            this.providerEmail = this.provider.value.email;
            this.providerAddress = this.provider.value.address;
  },
  error:(err: any) => {
    console.log(err);
  }
})
}

updateProvider(){
  let providerUpdated = {
    'id':this.idProvider,
    'name': this.providerName,
    'email':this.providerEmail,
    'address':this.providerAddress
  }
  this.providerService.UpdateProvider(providerUpdated).subscribe({
    next:(data:any) => {
      this.router.navigate(['providers']);


    },
    error:(err:any)  => {

    }}
  )
}
}