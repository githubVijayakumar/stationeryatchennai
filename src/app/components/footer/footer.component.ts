import { Component, inject } from '@angular/core';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="footer-inner">
        <div class="footer-brand-col">
          <div class="footer-logo">Sri <span>Traders</span></div>
          <p>Your trusted wholesale partner across India.</p>
          <div class="footer-contact-quick">
            <span>📍 Rānipet, Tamil Nadu</span>
            <span>📞 {{ data.contact.phone }}</span>
          </div>
        </div>
        <div class="footer-links-col">
          <div class="footer-col">
            <h5>Products</h5>
            <a href="#products">Stationery</a>
            <a href="#products">Water Bottles</a>
            <a href="#products">Jewellery Sets</a>
          </div>
          <div class="footer-col">
            <h5>Company</h5>
            <a href="#about">About Us</a>
            <a href="#clients">Our Clients</a>
            <a href="#why">Why Us</a>
          </div>
          <div class="footer-col">
            <h5>Connect</h5>
            <a href="#contact">Get a Quote</a>
            <a href="#contact">Send Enquiry</a>
            <a href="#contact">WhatsApp Us</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© {{ year }} Sri Traders · Rānipet, Tamil Nadu · All rights reserved.</span>
        <div class="footer-bottom-nav">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {
  data = inject(DataService);
  year = new Date().getFullYear();
}
