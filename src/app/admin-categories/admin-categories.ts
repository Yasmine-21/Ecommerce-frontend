import { Component,inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoryService } from '../category-service';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-admin-categories',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './admin-categories.html',
  styleUrl: './admin-categories.css',
})
export class AdminCategories {
 private service = inject(CategoryService);
  categories: any[] = [];
  categoryName: string = '';
  editId: number | null = null;

   ngOnInit(): void {
    this.loadCategories();
  }

   loadCategories(){
    this.service.getAll().subscribe(res => 
      this.categories = res);
  } 
  
  addCategory(){
    
    
    if(!this.categoryName.trim()) return;
    
    this.service.add({nameCat :this.categoryName}).subscribe(() => {
      this.categoryName=''; 
      this.loadCategories();
    }); 
  }
  editCategory(cat: any) {
    this.editId = cat.id;
    this.categoryName = cat.nameCat;
  }
updateCategory(){
  if (this.editId == null || !this.categoryName.trim() ) return;
  this.service.update(this.editId, {nameCat :this.categoryName}).subscribe(()=> { 
    this.loadCategories();
    this.editId=null; 
    this.categoryName='';
  });
 }

    deleteCategory(id:number): void{
      this.service.delete(id).subscribe(() =>
         this.loadCategories());
    }
  
    resetForm() {
       this.editId = null; this.categoryName = ''; 
        }
 
}
