import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { IMovie } from '../../models/movie';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-movie-table',
  templateUrl: './movie-table.component.html',
  styleUrls: ['./movie-table.component.scss']
})
export class MovieTableComponent implements OnInit {
displayColumns:Array<string>=["poster_path","title","release_date","vote_average"]
dataSource=new MatTableDataSource<IMovie>()
totalMoviesCount!:number;
currentPageNumber=1;
  constructor(private movieService:MovieService,private _router :Router) { }
  ngOnInit(): void {
    this.fetchMovies(this.currentPageNumber)
  }
fetchMovies(page:number){
  this.movieService.getMovies(page)
  .subscribe({
    next:(data)=>{
      console.log(data);
      this.dataSource.data=data.results
      this.totalMoviesCount=data.total_results
    },
    error:(err)=>{
      console.error(err);
    }
  })
}
onPageChange(eve:PageEvent){
console.log(eve);
this.fetchMovies(eve.pageIndex+1)
}
navigateToMovie(row:any){
console.log(row);
this._router.navigate(['movie',row.id])
}
}
