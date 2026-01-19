import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive,Router} from '@angular/router';
import { CategoryService } from '../category-service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';



@Component({
  selector: 'app-category-component',
  standalone: true,
  imports: [ RouterLink, RouterLinkActive,RouterModule,CommonModule],        // <-- Ajouter RouterModule ici
  templateUrl: './category-component.html',
  styleUrls: ['./category-component.css'],
})
export class CategoryComponent implements OnInit { 
  showCart: boolean = false;
  private service = inject(CategoryService);
  private router =inject(Router);
  
  
  categories: any[] = [];
  

  ngOnInit(): void {
    this.loadCategories();
    
  }

  loadCategories() {
    this.service.getAll().subscribe(res => this.categories = res);
  } 
   
 
  
      
}