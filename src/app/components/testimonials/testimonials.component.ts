import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="testimonials-section">
      <div class="section-label">What They Say</div>
      <h2 class="section-title">Client Testimonials</h2>
      <p class="section-sub">Real feedback from businesses that rely on us every season.</p>

      <div class="testi-grid">
        <div class="testi-card" *ngFor="let t of data.testimonials">
          <span class="testi-cat" [ngClass]="t.catClass">{{ t.category }}</span>
          <div class="testi-quote">"</div>
          <p class="testi-text">{{ t.text }}</p>
          <div class="testi-stars">{{ stars(t.stars) }}</div>
          <div class="testi-author">
            <div class="testi-av" [ngClass]="t.avatarClass">{{ t.initials }}</div>
            <div>
              <div class="testi-name">{{ t.name }}</div>
              <div class="testi-role">{{ t.role }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class TestimonialsComponent {
  data = inject(DataService);
  stars(n: number): string { return '★'.repeat(n); }
}
