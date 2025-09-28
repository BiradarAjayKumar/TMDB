import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-movie-details',
  templateUrl: './movie-details.component.html',
  styleUrls: ['./movie-details.component.scss']
})
export class MovieDetailsComponent implements OnInit {
  movieId !: string
  movieDetails: any;
  movieCredits: any;
  movieVideos: any;

  constructor(private _route: ActivatedRoute, private movieService: MovieService) { }

  ngOnInit(): void {
    // this.getMovieDetails()
    // this.getMovieDetails()
    this.getMovieDetails()
  }

getMovieDetails() {
    this._route.paramMap.subscribe(res => {
      console.log(res.get('id'));
      this.movieId = res.get('id')!
      if (this.movieId) {
        //detail ka api
        this.movieService.fetchMovieAllInfoForDetailPage(this.movieId).subscribe({
          next: (data) => {
            console.log(data);
            this.movieDetails = data.details;
            this.movieCredits = data.credits;
            this.movieVideos = data.videos;
          },
          error: (err) => {
            console.error('error', err);
          }
        });
      }
    })
  }
  /*getMovieDetails(){
    this.movieId = this._route.snapshot.paramMap.get('id')!
     this.movieService.fetchMovieDetails(this.movieId)
     .subscribe({
      next:movieObj=>{
        console.log(movieObj)
      },
      error:err=>{
        console.log(err)
      }
     })
     this.movieService.fetchMovieCredits(this.movieId)
     .subscribe({
      next:data=>{
        console.log(data)
      }
     })
  }
  
  */

  // getMovieDetails() {
  //   this.movieService.fetchMovieAllInfoForDetailPage(this.movieId).subscribe({
  //     next: (data) => {
  //       console.log(data);
  //       this.movieDetails = data.details;
  //       this.movieCredits = data.credits;
  //       this.movieVideos = data.videos;
  //     },
  //     error: (err) => {
  //       console.error('error', err);
  //     }
  //   });

  // }
}

