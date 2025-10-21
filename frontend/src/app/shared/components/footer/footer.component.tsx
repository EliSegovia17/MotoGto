import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"

@Component({
  selector: "app-footer",
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-section">
            <h3>MotoGto</h3>
            <p>Tu tienda de confianza para motocicletas de alta calidad.</p>
          </div>
          
          <div class="footer-section">
            <h4>Enlaces Rápidos</h4>
            <ul>
              <li><a href="/motorcycles">Motocicletas</a></li>
              <li><a href="/brands">Marcas</a></li>
              <li><a href="/categories">Categorías</a></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h4>Contacto</h4>
            <p>Email: info&#64;motogto.com</p>
            <p>Teléfono: +52 123 456 7890</p>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p>&copy; {{ currentYear }} MotoGto. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  `,
  styles: [
    `
    .footer {
      background: var(--secondary-color);
      color: var(--text-light);
      padding: 3rem 0 1rem;
      margin-top: 4rem;
    }

    .footer-content {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      margin-bottom: 2rem;
    }

    .footer-section h3,
    .footer-section h4 {
      margin-bottom: 1rem;
      color: var(--text-light);
    }

    .footer-section p {
      margin-bottom: 0.5rem;
      opacity: 0.9;
    }

    .footer-section ul {
      list-style: none;
    }

    .footer-section ul li {
      margin-bottom: 0.5rem;
    }

    .footer-section a {
      color: var(--text-light);
      text-decoration: none;
      opacity: 0.9;
      transition: opacity 0.3s ease;
    }

    .footer-section a:hover {
      opacity: 1;
    }

    .footer-bottom {
      text-align: center;
      padding-top: 2rem;
      border-top: 1px solid rgba(241, 250, 238, 0.2);
    }

    @media (max-width: 768px) {
      .footer-content {
        grid-template-columns: 1fr;
        text-align: center;
      }
    }
  `,
  ],
})
export class FooterComponent {
  currentYear = new Date().getFullYear()
}
