import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { catchError, forkJoin, map, Observable, throwError } from "rxjs";
import { ApiConfig, ApiResponse, IMovie } from "../models/movie";


@Injectable({
    providedIn:'root'
})
export class MovieService{
private readonly apiConfig:ApiConfig={
baseUrl:'https://api.themoviedb.org/3',
apiKey:'1ab0b6ee06ec01c77561b6ad6e0c1901',
defaultLanguage:'en-US'
};
private defaultHeader=new HttpHeaders({
    'Accept':'application/json'
})
constructor(private _http:HttpClient){
    
}
getMovies(page:number):Observable<ApiResponse<IMovie>>{
    let params=new HttpParams()
    .set('api_key',this.apiConfig.apiKey)
    .set('page',page)
    .set('language',this.apiConfig.defaultLanguage)
  return this._http.get<ApiResponse<IMovie>>(`${this.apiConfig.baseUrl}/movie/popular`,{params:params,headers:this.defaultHeader})
}


fetchMovieDetails(id:string):Observable<any>{
let MOVIE_URL=`${this.apiConfig.baseUrl}/movie/${id}`
let params=new HttpParams()
.set('api_key',this.apiConfig.apiKey)
.set('language',this.apiConfig.defaultLanguage)
return this._http.get(MOVIE_URL,{params:params})
}
fetchMovieCredits(id:string){
let MOVIE_URL=`${this.apiConfig.baseUrl}/movie/${id}/credits`
let params=new HttpParams()
.set('api_key',this.apiConfig.apiKey)
.set('language',this.apiConfig.defaultLanguage)
return this._http.get(MOVIE_URL,{params:params})
.pipe(map((data: any) => {
        return {
          cast: data.cast.slice(0, 10),
          crew: data.crew.slice(0, 10)
        }; 
      }),
catchError(error=>{
   return throwError(() => `Error: ${error}`);
})
)
}
fetchMovieVideos(id:string){
let MOVIE_URL=`${this.apiConfig.baseUrl}/movie/${id}/videos`
let params=new HttpParams()
.set('api_key',this.apiConfig.apiKey)
.set('language',this.apiConfig.defaultLanguage)
return this._http.get(MOVIE_URL,{params:params})
.pipe(catchError(error=>{
    return throwError(() => `Error: ${error}`);
}))
}
fetchMovieAllInfoForDetailPage(movieId:string){
    return forkJoin({
    details: this.fetchMovieDetails(movieId),
    credits: this.fetchMovieCredits(movieId),
     videos: this.fetchMovieVideos(movieId)
    })
}

}

