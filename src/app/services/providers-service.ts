import { UpdateProvider } from './../update-provider/update-provider';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Provider } from '../../models';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class ProvidersService {
  constructor(private http: HttpClient){

  }

  getProviders(){
return this.http.get(environment.urlApi+"providers/");
  }

  addProvider(provider:any){
    return this.http.post(environment.urlApi+"providers/",provider);
  }

  deleteProvider(providerId: number){
    return this.http.delete(environment.urlApi+"providers/"+providerId);
  }

  getProviderById(providerId:number){
    return this.http.get(environment.urlApi+"providers/"+providerId);
  }

  UpdateProvider(provider:Provider){
    return this.http.put(environment.urlApi+"providers/",provider);
  }
  
}
