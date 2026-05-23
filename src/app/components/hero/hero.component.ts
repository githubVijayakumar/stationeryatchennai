import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section class="hero" id="home">
      <div class="hero-bg">
        <div class="c1"></div>
        <div class="c2"></div>
      </div>

      <div class="hero-inner">
        <div class="hero-text">
          <div class="hero-tag">
            <span class="pulse-dot"></span>
            Wholesale Supplier · Tamil Nadu
          </div>
          <h1 class="hero-title">Quality Goods,<br/><em>Trusted</em> Supply.</h1>
          <p class="hero-sub">
            Your one-stop wholesale partner for premium stationery, durable water bottles,
            and exquisite jewellery sets — delivered with care across India.
          </p>
          <div class="hero-btns">
            <a href="#products" class="btn-primary">Explore Products</a>
            <a href="#contact"  class="btn-outline">Get a Quote</a>
          </div>
          <div class="hero-trust">
            <div class="hero-trust-item"><span>⭐</span><span>500+ Happy Clients</span></div>
            <div class="hero-trust-sep"></div>
            <div class="hero-trust-item"><span>✅</span><span>Quality Assured</span></div>
            <div class="hero-trust-sep"></div>
            <div class="hero-trust-item"><span>🚚</span><span>Pan-India Delivery</span></div>
          </div>
        </div>

        <div class="hero-visual">
          <div class="hero-card main-card">
            <div class="main-card-glow"></div>
            <div class="main-card-emoji">🏪</div>
            <h3>Sri Traders</h3>
            <p>Est. Rānipet, Tamil Nadu</p>
            <div class="main-card-divider"></div>
            <div class="main-card-stats">
              <div><strong>10+</strong><small>Years</small></div>
              <div><strong>3</strong><small>Categories</small></div>
              <div><strong>500+</strong><small>Clients</small></div>
            </div>
          </div>
          <div class="hero-card sm-card"><span>✒️</span><h4>Stationery</h4><p>Office &amp; school</p></div>
          <div class="hero-card sm-card"><span>💧</span><h4>Water Bottles</h4><p>Bulk-ready</p></div>
          <div class="hero-card sm-card wide-card"><span>💎</span><h4>Jewellery Sets</h4><p>Wholesale collections</p></div>
        </div>
      </div>

      <div class="scroll-hint">
        <span>Scroll</span>
        <div class="scroll-arrow"></div>
      </div>
    </section>
  `
})
export class HeroComponent {}
