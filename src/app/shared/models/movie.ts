import { Subject } from "rxjs";


export interface ApiConfig{
    baseUrl:string,
    apiKey:string,
    defaultLanguage:string
}


export interface IMovie{
    id:number,
    title:string,
    release_date:string,
    vote_average:number,
    poster_path:string

}

export interface ApiResponse<T>{
    page:number;
    results:T[];
    total_pages:number,
    total_results:number
}
let s= new Subject<string>()