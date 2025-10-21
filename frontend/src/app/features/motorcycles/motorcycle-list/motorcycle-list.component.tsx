import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterLink } from "@angular/router"
import { FormsModule } from "@angular/forms"
import type { MotorcycleService } from "../../../core/services/motorcycle.service"
import type { BrandService } from "../../../core/services/brand.service"
import type { CategoryService } from "../../../core/services/category.service"
import type { Motorcycle } from "../../../core/models/motorcycle.model"
import type { Brand } from "../../../core/models/brand.model"
import type { Category } from "../../../core/models/category.model"

@Component({
  selector: "app-motorcycle-list",
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="container">
      <div class="page-header">
        <h1>Catálogo de Motocicletas</h1>
        <p>Explora nuestra colección completa</p>
      </div>

       Filters 
      <div class="filters">
        <div class="filter-group">
          <label>Buscar</label>
          <input 
            type="text" 
            class="form-control" 
            [(ngModel)]="filters.search"
            (ngModelChange)="applyFilters()"
            placeholder="Buscar por nombre o modelo...">
        </div>

        <div class="filter-group">
          <label>Marca</label>
          <select class="form-control" [(ngModel)]="filters.brand" (ngModelChange)="applyFilters()">
            <option value="">Todas las marcas</option>
            @for (brand of brands; track brand._id) {
              <option [value]="brand._id">{{ brand.name }}</option>
            }
          </select>
        </div>

        <div class="filter-group">
          <label>Categoría</label>
          <select class="form-control" [(ngModel)]="filters.category" (ngModelChange)="applyFilters()">
            <option value="">Todas las categorías</option>
            @for (category of categories; track category._id) {
              <option [value]="category._id">{{ category.name }}</option>
            }
          </select>
        </div>

        <div class="filter-group">
          <label>Precio Mínimo</label>
          <input 
            type="number" 
            class="form-control" 
            [(ngModel)]="filters.minPrice"
            (ngModelChange)="applyFilters()"
            placeholder="0">
        </div>

        <div class="filter-group">
          <label>Precio Máximo</label>
          <input 
            type="number" 
            class="form-control" 
            [(ngModel)]="filters.maxPrice"
            (ngModelChange)="applyFilters()"
            placeholder="999999">
        </div>
      </div>

       Results 
      @if (loading) {
        <div class="spinner"></div>
      } @else if (motorcycles.length > 0) {
        <div class="results-info">
          <p>{{ motorcycles.length }} motocicletas encontradas</p>
        </div>

        <div class="grid grid-3">
          @for (motorcycle of motorcycles; track motorcycle._id) {
            <div class="card motorcycle-card">
              <div class="motorcycle-image">
                <img [src]="motorcycle.images[0] || '/classic-motorcycle.png'" 
                     [alt]="motorcycle.name">
                @if (!motorcycle.isAvailable || motorcycle.stock === 0) {
                  <div class="badge badge-unavailable">No Disponible</div>
                }
              </div>
              <div class="motorcycle-info">
                <h3>{{ motorcycle.name }}</h3>
                <p class="motorcycle-brand">{{ motorcycle.brand.name }}</p>
                <p class="motorcycle-model">{{ motorcycle.model }} - {{ motorcycle.year }}</p>
                <p class="motorcycle-price">\${{ motorcycle.price.toLocaleString() }}</p>
                <p class="motorcycle-stock">Stock: {{ motorcycle.stock }}</p>
                <a [routerLink]="['/motorcycles', motorcycle._id]" class="btn btn-primary">Ver Detalles</a>
              </div>
            </div>
          }
        </div>
      } @else {
        <div class="empty-state">
          <p>No se encontraron motocicletas con los filtros seleccionados</p>
          <button class="btn btn-outline" (click)="clearFilters()">Limpiar Filtros</button>
        </div>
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

    .filters {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
      margin-bottom: 2rem;
      padding: 1.5rem;
      background: white;
      border-radius: 0.75rem;
      box-shadow: var(--shadow);
    }

    .filter-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 600;
      font-size: 0.875rem;
    }

    .results-info {
      margin-bottom: 1.5rem;
      font-weight: 600;
      color: var(--secondary-color);
    }

    .motorcycle-card {
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .motorcycle-image {
      position: relative;
      width: 100%;
      height: 200px;
      overflow: hidden;
      border-radius: 0.5rem;
      margin-bottom: 1rem;
    }

    .motorcycle-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .badge {
      position: absolute;
      top: 0.5rem;
      right: 0.5rem;
      padding: 0.25rem 0.75rem;
      border-radius: 0.25rem;
      font-size: 0.75rem;
      font-weight: 700;
    }

    .badge-unavailable {
      background: var(--error);
      color: white;
    }

    .motorcycle-info {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .motorcycle-info h3 {
      font-size: 1.25rem;
      margin-bottom: 0.5rem;
    }

    .motorcycle-brand {
      color: var(--primary-color);
      font-weight: 600;
      margin-bottom: 0.25rem;
    }

    .motorcycle-model {
      color: #666;
      font-size: 0.875rem;
      margin-bottom: 0.5rem;
    }

    .motorcycle-price {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--secondary-color);
      margin-bottom: 0.5rem;
    }

    .motorcycle-stock {
      font-size: 0.875rem;
      color: #666;
      margin-bottom: 1rem;
    }

    .motorcycle-info .btn {
      margin-top: auto;
    }

    .empty-state {
      text-align: center;
      padding: 4rem 2rem;
    }

    .empty-state p {
      font-size: 1.125rem;
      color: #666;
      margin-bottom: 1.5rem;
    }
  `,
  ],
})
export class MotorcycleListComponent implements OnInit {
  motorcycles: Motorcycle[] = []
  brands: Brand[] = []
  categories: Category[] = []
  loading = true

  filters = {
    search: "",
    brand: "",
    category: "",
    minPrice: undefined as number | undefined,
    maxPrice: undefined as number | undefined,
  }

  constructor(
    private motorcycleService: MotorcycleService,
    private brandService: BrandService,
    private categoryService: CategoryService,
  ) {}

  ngOnInit(): void {
    this.loadBrands()
    this.loadCategories()
    this.loadMotorcycles()
  }

  loadBrands(): void {
    this.brandService.getAll().subscribe({
      next: (response) => {
        this.brands = response.data.brands || []
      },
    })
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (response) => {
        this.categories = response.data.categories || []
      },
    })
  }

  loadMotorcycles(): void {
    this.loading = true
    this.motorcycleService.getAll(this.filters).subscribe({
      next: (response) => {
        this.motorcycles = response.data.motorcycles || []
        this.loading = false
      },
      error: () => {
        this.loading = false
      },
    })
  }

  applyFilters(): void {
    this.loadMotorcycles()
  }

  clearFilters(): void {
    this.filters = {
      search: "",
      brand: "",
      category: "",
      minPrice: undefined,
      maxPrice: undefined,
    }
    this.loadMotorcycles()
  }
}
