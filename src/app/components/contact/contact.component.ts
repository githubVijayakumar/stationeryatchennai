import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { ToastService } from '../../services/toast.service';
import { EnquiryService } from '../../services/enquiry.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="contact-section" id="contact">
      <div class="section-label" style="color:var(--gold)">Get In Touch</div>
      <h2 class="section-title" style="color:#fff">Let's Do Business Together</h2>

      <div class="contact-grid">
        <!-- Contact Info -->
        <div class="contact-info">
          <p class="contact-intro">
            Ready to place a wholesale order or have questions about our products?
            We'd love to hear from you.
          </p>
          <div class="contact-items">
            <div class="contact-item">
              <div class="contact-icon">📍</div>
              <div>
                <label>Location</label>
                <p>{{ data.contact.address }}</p>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">📞</div>
              <div>
                <label>Phone / WhatsApp</label>
                <p>{{ data.contact.phone }}</p>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">✉️</div>
              <div>
                <label>Email</label>
                <p>{{ data.contact.email }}</p>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">🕐</div>
              <div>
                <label>Business Hours</label>
                <p>{{ data.contact.hours }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Enquiry Form -->
        <div class="contact-form">
          <div class="form-title">Send an Enquiry</div>

          <div class="form-row-2">
            <div class="form-group">
              <label>Your Name *</label>
              <input type="text" [(ngModel)]="form.name" placeholder="Full name" name="name"/>
            </div>
            <div class="form-group">
              <label>Phone *</label>
              <input type="tel" [(ngModel)]="form.phone" placeholder="+91 98XXX XXXXX" name="phone"/>
            </div>
          </div>

          <div class="form-group">
            <label>Email Address</label>
            <input type="email" [(ngModel)]="form.email" placeholder="you@email.com" name="email"/>
          </div>

          <div class="form-group">
            <label>Product Interest</label>
            <select [(ngModel)]="form.product" name="product">
              <option value="">Select a category</option>
              <option>Stationery</option>
              <option>Water Bottles</option>
              <option>Jewellery Sets</option>
              <option>Multiple Categories</option>
            </select>
          </div>

          <div class="form-group">
            <label>Your Message</label>
            <textarea [(ngModel)]="form.message" name="message"
              placeholder="Tell us your requirements, quantities needed, etc."></textarea>
          </div>

          <button class="submit-btn" (click)="submit()" [disabled]="loading()">
            <span>{{ loading() ? 'Sending…' : 'Send Enquiry' }}</span>
            <span class="btn-arrow" [class.spin]="loading()">→</span>
          </button>
        </div>
      </div>
    </section>

    <!-- Toast -->
    <div class="toast" [class.show]="toast.state().visible" [class.toast--error]="toast.state().type === 'error'">
      {{ toast.state().message }}
    </div>
  `
})
export class ContactComponent {
  data     = inject(DataService);
  toast    = inject(ToastService);
  enquiry  = inject(EnquiryService);
  loading  = signal(false);

  form = { name: '', phone: '', email: '', product: '', message: '' };

  async submit(): Promise<void> {
    if (!this.form.name.trim() || !this.form.phone.trim()) {
      this.toast.show('Please fill in your name and phone number.', 'error');
      return;
    }
    this.loading.set(true);
    try {
      await this.enquiry.submit({ ...this.form });
      this.toast.show('Enquiry submitted! We\'ll contact you soon.');
      this.form = { name: '', phone: '', email: '', product: '', message: '' };
    } finally {
      this.loading.set(false);
    }
  }
}
