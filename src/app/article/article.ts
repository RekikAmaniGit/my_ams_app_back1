import { ArticlesService } from './../services/articles-service';
import { Component, OnInit } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Article } from '../../models';

@Component({
  selector: 'app-article',
  standalone: false,
  templateUrl: './article.html',
  styleUrl: './article.css'
})
export class ArticleComponent implements OnInit{
  constructor(private articleService: ArticlesService){

  }

  listArticle = new BehaviorSubject<Article[] | null>(null);
  ngOnInit(): void {

    this.articleService.getArticles().subscribe({
      next: (data: any) => {
        console.log(data);
        console.log("data");
        this.listArticle.next(data);
      },
      error: (err) => {console.log("error:"+ err)}

    });
  }
}