import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, OnInit, WritableSignal, inject, input, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Observable } from 'rxjs';
import { errorDetail } from '../../util/errors';
import { submittable } from '../../util/forms';
import { FieldError } from '../form/field_error';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { BaseAuthService } from '../../service/auth.service';

// Self-service profile editor: name/locale save immediately; email and phone
// change are verify-before-apply (code to the new value). Phone change is shown
// only when the host enables phoneChangeEnabled (its backend has an SMS provider).
@Component({
  selector: 'sail-profile-editor',
  templateUrl: './profile_editor.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FieldError, ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatInputModule],
})
export class ProfileEditorComponent implements OnInit {
  private readonly profileSection = viewChild<ElementRef<HTMLElement>>('profileSection');
  private readonly emailSection = viewChild<ElementRef<HTMLElement>>('emailSection');
  private readonly phoneSection = viewChild<ElementRef<HTMLElement>>('phoneSection');
  private readonly auth = inject(BaseAuthService);
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);

  // Set by the host once its backend wires an SMS provider for phone codes.
  readonly phoneChangeEnabled = input(false);

  readonly loading = signal(false);
  /** False until the profile arrives; nothing is saved or reported "Not set" before that. */
  readonly loaded = signal(false);
  readonly profileMsg = signal('');
  readonly profileErr = signal('');
  readonly email = signal('');
  readonly phone = signal('');

  readonly profileForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: [''],
    locale: [''],
  });

  readonly emailPhase = signal<'idle' | 'enter' | 'code'>('idle');
  readonly emailMsg = signal('');
  readonly emailErr = signal('');
  readonly newEmail = new FormControl('', [Validators.required, Validators.email]);
  readonly emailCode = new FormControl('', [Validators.required]);

  readonly phonePhase = signal<'idle' | 'enter' | 'code'>('idle');
  readonly phoneMsg = signal('');
  readonly phoneErr = signal('');
  readonly newPhone = new FormControl('', [Validators.required]);
  readonly phoneCode = new FormControl('', [Validators.required]);

  ngOnInit(): void {
    this.load();
  }

  /** Loads the profile, keeping any field the user already edited. */
  load(): void {
    this.profileErr.set('');
    this.auth.getProfile().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (p) => {
        const { firstName, lastName, locale } = this.profileForm.controls;
        if (firstName.pristine) firstName.setValue(p.firstName);
        if (lastName.pristine) lastName.setValue(p.lastName);
        if (locale.pristine) locale.setValue(p.language);
        this.email.set(p.email ?? '');
        this.phone.set(p.phoneNumber ?? '');
        this.loaded.set(true);
      },
      error: () => this.profileErr.set('Could not load your profile.'),
    });
  }

  saveProfile(): void {
    if (!this.loaded() || !submittable(this.profileForm, this.profileSection()?.nativeElement)) return;
    const v = this.profileForm.getRawValue();
    this.profileMsg.set('');
    this.send(this.auth.updateProfile(v.firstName!, v.lastName ?? '', v.locale ?? ''), this.profileErr,
      'Could not save profile.', () => this.profileMsg.set('Profile saved.'));
  }

  startEmailChange(): void {
    this.emailMsg.set('');
    this.emailPhase.set('enter');
  }

  cancelEmailChange(): void {
    this.emailPhase.set('idle');
    this.emailMsg.set('');
    this.emailErr.set('');
    this.newEmail.reset();
    this.emailCode.reset();
  }

  sendEmailCode(): void {
    if (!submittable(this.newEmail, this.emailSection()?.nativeElement)) return;
    this.send(this.auth.requestEmailChange(this.newEmail.value!), this.emailErr, 'Could not send a code.', () => {
      this.emailPhase.set('code');
      this.emailMsg.set('We sent a code to your new email.');
    });
  }

  confirmEmailChange(): void {
    if (!submittable(this.emailCode, this.emailSection()?.nativeElement)) return;
    const email = this.newEmail.value!;
    this.send(this.auth.confirmEmailChange(email, Number(this.emailCode.value)), this.emailErr, 'Invalid or expired code.', () => {
      this.email.set(email);
      this.cancelEmailChange();
      this.emailMsg.set('Email updated.');
    });
  }

  startPhoneChange(): void {
    this.phoneMsg.set('');
    this.phonePhase.set('enter');
  }

  cancelPhoneChange(): void {
    this.phonePhase.set('idle');
    this.phoneMsg.set('');
    this.phoneErr.set('');
    this.newPhone.reset();
    this.phoneCode.reset();
  }

  sendPhoneCode(): void {
    if (!submittable(this.newPhone, this.phoneSection()?.nativeElement)) return;
    this.send(this.auth.requestPhoneChange(this.newPhone.value!), this.phoneErr, 'Could not send a code.', () => {
      this.phonePhase.set('code');
      this.phoneMsg.set('We sent a code to your new number.');
    });
  }

  confirmPhoneChange(): void {
    if (!submittable(this.phoneCode, this.phoneSection()?.nativeElement)) return;
    const phone = this.newPhone.value!;
    this.send(this.auth.confirmPhoneChange(phone, Number(this.phoneCode.value)), this.phoneErr, 'Invalid or expired code.', () => {
      this.phone.set(phone);
      this.cancelPhoneChange();
      this.phoneMsg.set('Phone updated.');
    });
  }

  private send(request: Observable<unknown>, error: WritableSignal<string>, fallback: string, done: () => void): void {
    this.loading.set(true);
    error.set('');
    request.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => { this.loading.set(false); done(); },
      error: (e) => { this.loading.set(false); error.set(errorDetail(e, fallback)); },
    });
  }
}
