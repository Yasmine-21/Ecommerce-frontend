import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../category-service';
import { ProductService } from '../product-service';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-products.html',
  styleUrls: ['./admin-products.css'],
})
export class AdminProducts implements OnInit {

  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);

  categories: any[] = [];
  products: any[] = [];

  product = {
    id: 0,
    namePr: '',
    price: 0,
    quantityStock: 0,
    description: '',
    imageUrl: '',
    category: { id: 0 }
  };

  selectedFile: File | null = null;
  isEdit = false;

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getAll().subscribe({
      next: data => this.products = data,
      error: err => console.error('Erreur loadProducts', err)
    });
  }

  loadCategories() {
    this.categoryService.getAll().subscribe({
      next: data => this.categories = data,
      error: err => console.error('Erreur loadCategories', err)
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  // 🔥 MÉTHODE CORRIGÉE
  saveProduct() {

    if (!this.product.category.id || this.product.category.id === 0) {
      alert('Veuillez choisir une catégorie');
      return;
    }

    const payload = {
      namePr: this.product.namePr,
      price: this.product.price,
      quantityStock: this.product.quantityStock,
      description: this.product.description,
      category: { id: this.product.category.id }
    };

    // 🔵 AJOUT
    if (!this.isEdit) {
      this.productService.add(payload).subscribe({
        next: (createdProduct: any) => {
          if (this.selectedFile) {
            this.uploadImage(createdProduct.id);
          } else {
            this.loadProducts();
            this.resetForm();
          }
        },
        error: err => {
          console.error('Erreur ajout produit', err);
          alert('Erreur lors de l’ajout');
        }
      });
    }

    // 🟠 MODIFICATION
    else {
      this.productService.update(this.product.id, payload).subscribe({
        next: () => {
          if (this.selectedFile) {
            this.uploadImage(this.product.id);
          } else {
            this.loadProducts();
            this.resetForm();
          }
        },
        error: err => {
          console.error('Erreur modification produit', err);
          alert('Erreur lors de la modification');
        }
      });
    }
  }

  // 🔥 RESET SE FAIT ICI, PAS AVANT
  uploadImage(productId: number) {
    if (!this.selectedFile) return;

    const formData = new FormData();
    formData.append('image', this.selectedFile);

    this.productService.uploadImage(productId, formData).subscribe({
      next: () => {
        this.loadProducts();
        this.resetForm();
      },
      error: err => {
        console.error('Erreur upload image', err);
        alert('Erreur upload image');
      }
    });
  }

  editProduct(p: any) {
    this.product = {
      id: p.id,
      namePr: p.namePr,
      price: p.price,
      quantityStock: p.quantityStock,
      description: p.description,
      imageUrl: p.imageUrl,
      category: { id: p.category.id }
    };
    this.isEdit = true;
    this.selectedFile = null;
  }

  deleteProduct(id: number) {
    this.productService.delete(id).subscribe({
      next: () => this.loadProducts(),
      error: err => console.error('Erreur suppression', err)
    });
  }

  resetForm() {
    this.product = {
      id: 0,
      namePr: '',
      price: 0,
      quantityStock: 0,
      description: '',
      imageUrl: '',
      category: { id: 0 }
    };
    this.selectedFile = null;
    this.isEdit = false;
  }
}
