import { Component, inject } from '@angular/core';
import { ToasterService } from '../../services/toasterService';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.html',
  styleUrl: './users.scss'
})
export class Users {
  private toasterService = inject(ToasterService);

  showToaster() {
    // this.toasterService.success('success message');
    // this.toasterService.error('error message');
    // this.toasterService.info('info message');
    this.toasterService.warning('warning message');
  }
}
