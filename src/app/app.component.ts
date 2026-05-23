import { Component } from '@angular/core';
import { NavComponent }           from './components/nav/nav.component';
import { HeroComponent }          from './components/hero/hero.component';
import { StatsComponent }         from './components/stats/stats.component';
import { ProductsComponent }      from './components/products/products.component';
import { ClientsComponent }       from './components/clients/clients.component';
import { TestimonialsComponent }  from './components/testimonials/testimonials.component';
import { WhyUsComponent }         from './components/why-us/why-us.component';
import { AboutComponent }         from './components/about/about.component';
import { ContactComponent }       from './components/contact/contact.component';
import { FooterComponent }        from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavComponent,
    HeroComponent,
    StatsComponent,
    ProductsComponent,
    ClientsComponent,
    TestimonialsComponent,
    WhyUsComponent,
    AboutComponent,
    ContactComponent,
    FooterComponent
  ],
  template: `
    <app-nav></app-nav>
    <main>
      <app-hero></app-hero>
      <app-stats></app-stats>
      <app-products></app-products>
      <app-clients></app-clients>
      <app-testimonials></app-testimonials>
      <app-why-us></app-why-us>
      <app-about></app-about>
      <app-contact></app-contact>
    </main>
    <app-footer></app-footer>
  `
})
export class AppComponent {}
