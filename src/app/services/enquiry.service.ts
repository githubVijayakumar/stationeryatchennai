import { Injectable } from '@angular/core';
import { Enquiry } from '../models/data.model';

@Injectable({ providedIn: 'root' })
export class EnquiryService {
  private submissions: Enquiry[] = [];

  submit(data: Enquiry): Promise<void> {
    return new Promise(resolve => {
      setTimeout(() => {
        this.submissions.push(data);
        resolve();
      }, 800);
    });
  }

  getCount(): number {
    return this.submissions.length;
  }
}
