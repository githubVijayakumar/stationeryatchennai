import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="products" id="products">
      <div class="section-head">
        <div>
          <div class="section-label">What We Offer</div>
          <h2 class="section-title">Our Product Range</h2>
        </div>
        <p class="section-sub" style="text-align:right;max-width:300px">
          Wholesale pricing on every category. Flexible MOQ for all business sizes.
        </p>
      </div>

      <div class="products-grid">
        <div class="product-card" *ngFor="let p of data.products">
          <div class="product-thumb" [ngClass]="p.thumbClass">
            <span>{{ p.emoji }}</span>
            <div class="thumb-shine"></div>
          </div>
          <div class="product-body">
            <span class="product-tag" [ngClass]="p.tagClass">{{ p.tag }}</span>
            <h3>{{ p.title }}</h3>
            <p>{{ p.desc }}</p>
            <div class="product-chips">
              <span class="chip" *ngFor="let f of p.features">{{ f }}</span>
            </div>
            <a href="#contact" class="product-cta">Enquire Now →</a>
          </div>
        </div>
      </div>
    </section>
  `
})
export class ProductsComponent {
  data = inject(DataService);
}
