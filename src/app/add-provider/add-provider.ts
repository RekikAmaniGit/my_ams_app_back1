import { ProvidersService } from './../services/providers-service';
import { Component, OnInit, Provider } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-provider',
  standalone: false,
  templateUrl: './add-provider.html',
  styleUrl: './add-provider.css'
})
export class AddProvider implements OnInit{

  constructor(private providerService: ProvidersService, private router: Router){

  }

  saveProvider(provider: Provider){
    this.providerService.addProvider(provider).subscribe({
      next: (data: any) => {
        this.router.navigate(['providers']);

      },
      error:(err) =>{
        console.log("error",err);
      }
    })
  }

 ngOnInit(): void {
   
  }
}
