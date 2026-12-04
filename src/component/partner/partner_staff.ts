import { ChangeDetectionStrategy, Component, ElementRef, OnInit, ViewEncapsulation, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { Observable } from 'rxjs';
import { BaseAsync } from '../abstract/base_async';
import { FieldError } from '../form/field_error';
import { StaffMember, StaffRole } from '../../model/partner_staff';
import { BaseAuthService } from '../../service/auth.service';
import { PartnerStaffService } from '../../service/partner_staff.service';
import { PromptService } from '../../service/prompt.service';
import { submittable } from '../../util/forms';

/** The session partner's members and their partner-scoped roles, with invitation; each action shows only to its grant holders. */
@Component({
  selector: 'sail-partner-staff',
  templateUrl: './partner_staff.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [FieldError, MatButtonModule, MatFormFieldModule, MatIconModule, MatInputModule, MatSelectModule, ReactiveFormsModule],
})
export class PartnerStaffComponent extends BaseAsync implements OnInit {
  private readonly service = inject(PartnerStaffService);
  private readonly auth = inject(BaseAuthService);
  private readonly prompt = inject(PromptService);
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;

  /** The partner-scoped roles offered for grant and invitation; keel refuses any other. */
  readonly roles = input.required<readonly StaffRole[]>();

  readonly staff = signal<StaffMember[]>([]);
  readonly inviteForm = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    roles: [[] as string[]],
  });

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.run(this.service.staff(), (staff) => this.staff.set(staff), 'Could not load the staff.');
  }

  can(action: 'GRANT_ROLE' | 'REVOKE_ROLE' | 'END' | 'INVITE'): boolean {
    return this.auth.hasPermission('PARTNER_USER', action, 'partner_user');
  }

  caption(roleId: string): string {
    return this.roles().find((r) => r.id === roleId)?.caption ?? roleId;
  }

  grantable(member: StaffMember): StaffRole[] {
    return this.roles().filter((r) => !member.roles.includes(r.id));
  }

  grant(member: StaffMember, event: MatSelectChange): void {
    const roleId: string = event.value;
    event.source.value = null;
    this.change(this.service.grantRole(member.userId, roleId), `${this.caption(roleId)} granted to ${member.name}.`);
  }

  revoke(member: StaffMember, roleId: string): void {
    this.prompt.ask({ title: `Revoke ${this.caption(roleId)} from ${member.name}?`, action: 'Revoke role', destructive: true },
      () => this.change(this.service.revokeRole(member.userId, roleId), `${this.caption(roleId)} revoked from ${member.name}.`));
  }

  remove(member: StaffMember): void {
    this.prompt.ask({ title: `Remove ${member.name}?`, message: 'Their roles here end and their sessions are signed out.', action: 'Remove member', destructive: true },
      () => this.change(this.service.end(member.userId), `${member.name} removed.`));
  }

  invite(): void {
    if (!submittable(this.inviteForm, this.host)) return;
    const { email, roles } = this.inviteForm.getRawValue();
    this.run(this.service.invite(email, roles), () => {
      this.inviteForm.reset();
      this.successMessage.set(`Invitation sent to ${email}.`);
    }, 'Could not send the invitation.');
  }

  private change(request: Observable<unknown>, done: string): void {
    this.run(request, () => {
      this.reload();
      this.successMessage.set(done);
    }, 'Could not change the staff.');
  }
}
