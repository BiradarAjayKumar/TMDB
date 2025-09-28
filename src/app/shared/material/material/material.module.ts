import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';

@NgModule({
  declarations: [],
  imports: [
    MatTableDataSource,
    CommonModule
  ],
  exports:[MatTableDataSource]
})
export class MaterialModule { }
