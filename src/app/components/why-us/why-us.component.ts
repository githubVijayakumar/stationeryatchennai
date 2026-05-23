import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-why-us',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="why-section" id="why">
      <div class="section-label" style="color:var(--gold)">Our Advantages</div>
      <h2 class="section-title" style="color:#fff">Why Choose Sri Traders?</h2>
      <p class="section-sub" style="color:rgba(255,255,255,.52)">
        We don't just supply — we build partnerships built on trust, quality, and reliability.
      </p>
      <div class="why-grid">
        <div class="why-card" *ngFor="let w of data.whyUs">
          <div class="why-icon">{{ w.icon }}</div>
          <h4>{{ w.title }}</h4>
          <p>{{ w.desc }}</p>
        </div>
      </div>
    </section>
  `
})
export class WhyUsComponent {
  data = inject(DataService);
}
