import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterLink } from "@angular/router"
import type { CategoryService } from "../../../core/services/category.service"
import type { Category } from "../../../core/models/category.model"

@Component({
  selector: "app-category-list",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container">
      <div class="page-header">
        <h1>Categorías de Motocicletas</h1>
        <p>Encuentra el tipo de moto que buscas</p>
      </div>

      @if (loading) {
        <div class="spinner"></div>
      } @else if (categories.length > 0) {
        <div class="grid grid-4">
          @for (category of categories; track category._id) {
            <a [routerLink]="['/motorcycles']" [queryParams]="{category: category._id}" class="category-card card">
              @if (category.icon) {
                <div class="category-icon">{{ category.icon }}</div>
              }
              <h3>{{ category.name }}</h3>
              <p>{{ category.description }}</p>
            </a>
          }
        </div>
      } @else {
        <p class="text-center">No hay categorías disponibles</p>
      }
    </div>
  `,
  styles: [
    `
    .page-header {
      text-align: center;
      margin: 3rem 0;
    }

    .page-header h1 {
      color: var(--secondary-color);
      margin-bottom: 0.5rem;
    }

    .category-card {
      text-align: center;
      padding: 2rem;
      text-decoration: none;
      color: inherit;
      transition: all 0.3s ease;
      cursor: pointer;
    }

    .category-card:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-lg);
    }

    .category-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .category-card h3 {
      color: var(--secondary-color);
      margin-bottom: 0.5rem;
    }

    .category-card p {
      color: #666;
      font-size: 0.875rem;
    }
  `,
  ],
})
export class CategoryListComponent implements OnInit {
  categories: Category[] = []
  loading = true

  constructor(private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.loadCategories()
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (response) => {
        this.categories = response.data.categories || []
        this.loading = false
      },
      error: () => {
        this.loading = false
      },
    })
  }
}
