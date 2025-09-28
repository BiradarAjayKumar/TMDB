import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { MovieDetailsComponent } from "./shared/components/movie-details/movie-details.component";
import { MovieTableComponent } from "./shared/components/movie-table/movie-table.component";


const routes:Routes=[
    {
        path:'',
        component:MovieTableComponent
    },
    {
        path:'movie/:id',
        component:MovieDetailsComponent
    }
]

@NgModule({
    imports:[RouterModule.forRoot(routes)],
    exports:[RouterModule]
})
export class AppRoutingModule{

}