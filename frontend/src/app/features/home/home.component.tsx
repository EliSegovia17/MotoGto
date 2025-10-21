import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterLink } from "@angular/router"
import type { MotorcycleService } from "../../core/services/motorcycle.service"
import type { Motorcycle } from "../../core/models/motorcycle.model"

@Component({
  selector: "app-home",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="home">
       Hero Section 
      <section class="hero">
        <div class="container">
          <div class="hero-content">
            <h1>Encuentra tu Motocicleta Perfecta</h1>
            <p>Explora nuestra colección de motocicletas de las mejores marcas del mundo</p>
            <div class="hero-actions">
              <a routerLink="/motorcycles" class="btn btn-primary">Ver Catálogo</a>
              <a routerLink="/brands" class="btn btn-outline">Explorar Marcas</a>
            </div>
          </div>
        </div>
      </section>

       Featured Motorcycles 
      <section class="featured">
        <div class="container">
          <h2 class="text-center">Motocicletas Destacadas</h2>
          
          @if (loading) {
            <div class="spinner"></div>
          } @else if (motorcycles.length > 0) {
            <div class="grid grid-3">
              @for (motorcycle of motorcycles; track motorcycle._id) {
                <div class="card motorcycle-card">
                  <div class="motorcycle-image">
                    <img [src]="motorcycle.images[0] || '/classic-motorcycle.png'" 
                         [alt]="motorcycle.name">
                  </div>
                  <div class="motorcycle-info">
                    <h3>{{ motorcycle.name }}</h3>
                    <p class="motorcycle-brand">{{ motorcycle.brand.name }}</p>
                    <p class="motorcycle-price">\${{ motorcycle.price.toLocaleString() }}</p>
                    <a [routerLink]="['/motorcycles', motorcycle._id]" class="btn btn-primary">Ver Detalles</a>
                  </div>
                </div>
              }
            </div>
          } @else {
            <p class="text-center">No hay motocicletas disponibles</p>
          }
        </div>
      </section>

       Features 
      <section class="features">
        <div class="container">
          <h2 class="text-center">¿Por qué elegirnos?</h2>
          <div class="grid grid-3">
            <div class="feature-card">
              <div class="feature-icon">🏆</div>
              <h3>Calidad Garantizada</h3>
              <p>Solo trabajamos con las mejores marcas del mercado</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">🚚</div>
              <h3>Envío Seguro</h3>
              <p>Entrega segura y rápida a todo el país</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">💰</div>
              <h3>Mejores Precios</h3>
              <p>Precios competitivos y opciones de financiamiento</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [
    `
    .hero {
      background: linear-gradient(135deg, var(--secondary-color) 0%, var(--primary-color) 100%);
      color: white;
      padding: 6rem 0;
      text-align: center;
    }

    .hero-content h1 {
      font-size: 3rem;
      margin-bottom: 1rem;
      color: white;
    }

    .hero-content p {
      font-size: 1.25rem;
      margin-bottom: 2rem;
      opacity: 0.95;
    }

    .hero-actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
    }

    .featured,
    .features {
      padding: 4rem 0;
    }

    .featured h2,
    .features h2 {
      margin-bottom: 3rem;
    }

    .motorcycle-card {
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .motorcycle-image {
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
      margin-bottom: 0.5rem;
    }

    .motorcycle-price {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--secondary-color);
      margin-bottom: 1rem;
    }

    .motorcycle-info .btn {
      margin-top: auto;
    }

    .feature-card {
      text-align: center;
      padding: 2rem;
    }

    .feature-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .feature-card h3 {
      margin-bottom: 0.5rem;
    }

    @media (max-width: 768px) {
      .hero-content h1 {
        font-size: 2rem;
      }

      .hero-content p {
        font-size: 1rem;
      }
    }
  `,
  ],
})
export class HomeComponent implements OnInit {
  motorcycles: Motorcycle[] = []
  loading = true

  constructor(private motorcycleService: MotorcycleService) {}

  ngOnInit(): void {
    this.loadFeaturedMotorcycles()
  }

  loadFeaturedMotorcycles(): void {
    this.motorcycleService.getAll().subscribe({
      next: (response) => {
        this.motorcycles = response.data.motorcycles?.slice(0, 6) || []
        this.loading = false
      },
      error: () => {
        this.loading = false
      },
    })
  }
}
