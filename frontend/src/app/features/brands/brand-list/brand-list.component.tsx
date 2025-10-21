import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import type { BrandService } from "../../../core/services/brand.service"
import type { Brand } from "../../../core/models/brand.model"

@Component({
  selector: "app-brand-list",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <div class="page-header">
        <h1>Marcas de Motocicletas</h1>
        <p>Conoce las mejores marcas del mundo</p>
      </div>

      @if (loading) {
        <div class="spinner"></div>
      } @else if (brands.length > 0) {
        <div class="grid grid-3">
          @for (brand of brands; track brand._id) {
            <div class="card brand-card">
              @if (brand.logo) {
                <div class="brand-logo">
                  <img [src]="brand.logo" [alt]="brand.name">
                </div>
              }
              <div class="brand-info">
                <h3>{{ brand.name }}</h3>
                <p class="brand-country">🌍 {{ brand.country }}</p>
                <p class="brand-description">{{ brand.description }}</p>
                @if (brand.website) {
                  <a [href]="brand.website" target="_blank" class="brand-website">
                    Visitar sitio web →
                  </a>
                }
              </div>
            </div>
          }
        </div>
      } @else {
        <p class="text-center">No hay marcas disponibles</p>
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

    .brand-card {
      text-align: center;
      padding: 2rem;
    }

    .brand-logo {
      width: 120px;
      height: 120px;
      margin: 0 auto 1.5rem;
      border-radius: 50%;
      overflow: hidden;
      background: var(--accent-color);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .brand-logo img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      padding: 1rem;
    }

    .brand-info h3 {
      color: var(--secondary-color);
      margin-bottom: 0.5rem;
    }

    .brand-country {
      color: var(--primary-color);
      font-weight: 600;
      margin-bottom: 1rem;
    }

    .brand-description {
      color: #666;
      line-height: 1.6;
      margin-bottom: 1rem;
    }

    .brand-website {
      color: var(--primary-color);
      text-decoration: none;
      font-weight: 600;
      display: inline-block;
      transition: transform 0.3s ease;
    }

    .brand-website:hover {
      transform: translateX(4px);
    }
  `,
  ],
})
export class BrandListComponent implements OnInit {
  brands: Brand[] = []
  loading = true

  constructor(private brandService: BrandService) {}

  ngOnInit(): void {
    this.loadBrands()
  }

  loadBrands(): void {
    this.brandService.getAll().subscribe({
      next: (response) => {
        this.brands = response.data.brands || []
        this.loading = false
      },
      error: () => {
        this.loading = false
      },
    })
  }
}
