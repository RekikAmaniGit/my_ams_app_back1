import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ArticlesService {
  constructor(private  httpClient: HttpClient){

  }

  getArticles(){
    return this.httpClient.get("http://127.0.0.1:8088/article/");
  }
  
}
