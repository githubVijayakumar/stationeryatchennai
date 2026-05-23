import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section class="about-section" id="about">
      <div class="about-grid">
        <div class="about-visual">
          <div class="about-visual-inner">
            <div class="about-icon-ring"><span>🏪</span></div>
            <h3>Sri Traders</h3>
            <p>Established · Rānipet, Tamil Nadu</p>
            <div class="about-badges">
              <span>✒️ Stationery</span>
              <span>💧 Bottles</span>
              <span>💎 Jewellery</span>
            </div>
          </div>
        </div>

        <div class="about-text">
          <div class="section-label">About Us</div>
          <h2 class="section-title">Your Trusted<br/>Wholesale Partner</h2>
          <p class="section-sub" style="max-width:100%;margin-bottom:28px">
            Sri Traders is a well-established wholesale supplier based in Rānipet, Tamil Nadu.
            We cater to retailers, resellers, corporates, schools, and gift shops across India
            with a diverse range of high-quality products.
          </p>
          <div class="about-list">
            <div class="about-item" *ngFor="let item of aboutPoints">
              <div class="about-dot">✓</div>
              <p><strong>{{ item.title }}</strong> — {{ item.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class AboutComponent {
  aboutPoints = [
    { title: 'Multiple Categories',  desc: 'Stationery, water bottles, and jewellery sets all available under one brand.' },
    { title: 'Bulk & Retail-Ready',  desc: 'Whether you need 50 units or 5,000 units, we\'ve got you covered with flexible ordering.' },
    { title: 'Customer First',       desc: 'We believe in building lasting relationships through transparency, fair pricing, and great service.' },
    { title: 'Pan-India Reach',      desc: 'Based in Tamil Nadu, we ship across India and welcome buyers from all states.' }
  ];
}
