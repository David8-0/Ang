import { Component, inject, signal, effect } from '@angular/core';
import { ToasterService } from '../../services/toasterService';

@Component({
  selector: 'app-toaster',
  imports: [],
  templateUrl: './toaster.html',
  styleUrl: './toaster.scss'
})
export class Toaster {
  toasterService = inject(ToasterService);
  isClosing = signal(false);
  displayToaster = signal(this.toasterService.toaster());
  
  constructor() {
    // Watch for toaster changes and handle animation
    effect(() => {
      const currentToaster = this.toasterService.toaster();
      if (!currentToaster && this.displayToaster()) {
        // Toaster is being removed, animate out first
        this.isClosing.set(true);
        setTimeout(() => {
          this.displayToaster.set(null);
          this.isClosing.set(false);
        }, 300);
      } else if (currentToaster) {
        // New toaster is being shown
        this.isClosing.set(false);
        this.displayToaster.set(currentToaster);
      }
    });
  }
  
  get toaster() {
    return this.displayToaster();
  }

  getIcon(type: string): string {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'warning':
        return '⚠';
      case 'info':
        return 'ℹ';
      default:
        return 'ℹ';
    }
  }

  close() {
    this.isClosing.set(true);
    // Wait for animation to complete before removing from DOM
    setTimeout(() => {
      this.toasterService.hide();
    }, 300); // Match animation duration
  }
}

