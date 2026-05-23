import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav [class.scrolled]="scrolled()">
      <a href="#home" class="nav-brand">Sri <span>Traders</span></a>

      <ul class="nav-links" [class.open]="menuOpen()">
        <li><a href="#products"     class="nav-link" (click)="close()">Products</a></li>
        <li><a href="#clients"      class="nav-link" (click)="close()">Clients</a></li>
        <li><a href="#about"        class="nav-link" (click)="close()">About Us</a></li>
        <li><a href="#why"          class="nav-link" (click)="close()">Why Us</a></li>
        <li><a href="#contact"      class="nav-cta"  (click)="close()">Contact Us</a></li>
      </ul>

      <button class="hamburger" [class.open]="menuOpen()" (click)="toggle()" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
    </nav>
  `
})
export class NavComponent {
  scrolled = signal(false);
  menuOpen = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 40);
  }

  toggle(): void { this.menuOpen.update(v => !v); }
  close(): void  { this.menuOpen.set(false); }
}
