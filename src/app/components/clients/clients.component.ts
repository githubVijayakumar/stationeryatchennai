import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="clients-section" id="clients">
      <div class="section-label">Who We Serve</div>
      <h2 class="section-title">Our Valued Clients</h2>
      <p class="section-sub">
        Trusted by schools, retailers, corporates, and gift shops across Tamil Nadu and beyond.
      </p>
      <div class="clients-grid">
        <div class="client-card" *ngFor="let c of data.clients">
          <div class="client-emoji">{{ c.emoji }}</div>
          <div class="client-name">{{ c.name }}</div>
          <div class="client-meta">{{ c.type }} · {{ c.location }}</div>
        </div>
      </div>
    </section>
  `
})
export class ClientsComponent {
  data = inject(DataService);
}
