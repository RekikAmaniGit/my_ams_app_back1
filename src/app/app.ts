import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  logo:string = "amkllf.jpg"
  protected title = 'ams';
  formation:string="formation angular"
  tabs: any[]  = [
    {nom:"amani", prenom:"azeret", age:"12"},
    {nom:"amani1", prenom:"azeret1", age:"121"},
    {nom:"amani2", prenom:"azeret2", age:"122"},
  ]

  displaySuccess(){
    alert("ok");
  }
}
