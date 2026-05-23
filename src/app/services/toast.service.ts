import { Injectable, signal } from '@angular/core';

export interface ToastState {
  visible: boolean;
  message: string;
  type: 'success' | 'error';
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  state = signal<ToastState>({ visible: false, message: '', type: 'success' });
  private timer: any;

  show(message: string, type: 'success' | 'error' = 'success'): void {
    clearTimeout(this.timer);
    this.state.set({ visible: true, message, type });
    this.timer = setTimeout(() => {
      this.state.set({ ...this.state(), visible: false });
    }, 3500);
  }
}
