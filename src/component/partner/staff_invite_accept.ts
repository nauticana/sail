import { ChangeDetectionStrategy, Component, inject, input, output, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { BaseAsync } from '../abstract/base_async';
import { PartnerStaffService } from '../../service/partner_staff.service';

/** Accepts a staff invitation for the signed-in account; bind the link's `token` and `invitation` query parameters. */
@Component({
  selector: 'sail-staff-invite-accept',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButtonModule],
  template: `
    @if (accepted()) {
      <p role="status">You joined the team.</p>
    } @else {
      <p>You were invited to join a team.</p>
      <button matButton="filled" type="button" [disabled]="loading() || !token() || !invitation()" (click)="accept()">Accept invitation</button>
    }
    @if (errorMessage()) { <p role="alert">{{ errorMessage() }}</p> }`,
})
export class StaffInviteAcceptComponent extends BaseAsync {
  private readonly service = inject(PartnerStaffService);

  readonly token = input('');
  readonly invitation = input('');
  readonly joined = output<void>();
  readonly accepted = signal(false);

  accept(): void {
    this.run(this.service.acceptInvite(this.token(), this.invitation()), () => {
      this.accepted.set(true);
      this.joined.emit();
    }, 'Could not accept the invitation.');
  }
}
