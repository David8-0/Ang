import { Injectable, signal } from '@angular/core';

export type ToasterType = 'success' | 'error' | 'info' | 'warning';

export interface IToasterMessage {
  message: string;
  type: ToasterType;
}

@Injectable({
  providedIn: 'root',
})
export class ToasterService {
  private _toaster = signal<IToasterMessage | null>(null);
  readonly toaster = this._toaster.asReadonly();

  show(message: string, type: ToasterType = 'info') {
    this._toaster.set({ message, type });
    
    // Auto-hide after 3 seconds
    setTimeout(() => {
      this.hide();
    }, 3000);
  }

  hide() {
    this._toaster.set(null);
  }

  success(message: string) {
    this.show(message, 'success');
  }

  error(message: string) {
    this.show(message, 'error');
  }

  info(message: string) {
    this.show(message, 'info');
  }

  warning(message: string) {
    this.show(message, 'warning');
  }
}

