import { ChangeDetectionStrategy, Component, OnInit, ViewEncapsulation, inject, input, output, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { BaseAsync } from '../abstract/base_async';
import { UserPaymentMethodService } from '../../service/user_payment_method.service';
import { PromptService } from '../../service/prompt.service';
import { UserPaymentMethod } from '../../model/appdata';

// Stripe's card brand codes, which keel stores unchanged.
const BRAND_NAMES: Record<string, string> = {
  amex: 'American Express',
  cartes_bancaires: 'Cartes Bancaires',
  diners: 'Diners Club',
  discover: 'Discover',
  eftpos_au: 'Eftpos Australia',
  jcb: 'JCB',
  link: 'Link',
  mastercard: 'Mastercard',
  unionpay: 'UnionPay',
  visa: 'Visa',
};

/**
 * End-user saved payment methods.
 *
 * Drop-in screen that lists the caller's cards/wallets, with set-default
 * + remove actions. Inherits loading/error state from BaseAsync.
 *
 * Customise the heading and "add" CTA via inputs; emit (addClicked) so
 * the consumer routes to its own SetupIntent flow: BillingService.createSetupIntent()
 * returns the client secret; the provider payment sheet stays app-owned.
 *
 * Ships no CSS — the consuming app styles the classes globally.
 *
 * Selector: <sail-user-payment-methods>
 */
@Component({
  selector: 'sail-user-payment-methods',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [MatButtonModule, MatCardModule, MatIconModule],
  templateUrl: './user_payment_methods.html',
})
export class UserPaymentMethodsComponent extends BaseAsync implements OnInit {
  readonly title = input('Payment Methods');
  readonly addLabel = input('Add Payment Method');
  readonly emptyLabel = input('No saved payment methods yet.');
  readonly showAdd = input(true);
  /** Ask before removing; the server detaches the method at the provider. */
  readonly confirmRemove = input(true);
  readonly confirmRemoveTitle = input('Remove this payment method?');
  readonly confirmRemoveAction = input('Remove');
  /** Brand names by provider code, over the built-in card brands. */
  readonly brandNames = input<Record<string, string>>({});

  /** Emitted when the "Add" button is tapped. Consumer routes to its SetupIntent flow. */
  readonly addClicked = output<void>();
  /** Emitted after a successful set-default flip. */
  readonly defaultChanged = output<UserPaymentMethod>();
  /** Emitted after a method is detached and removed. */
  readonly removed = output<UserPaymentMethod>();

  private readonly service = inject(UserPaymentMethodService);
  private readonly prompt = inject(PromptService);

  readonly methods = signal<UserPaymentMethod[]>([]);

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.run(
      this.service.list(),
      (rows) => {
        // Sort default-first locally — keel's generic CRUD doesn't
        // honour a sort hint without rest_api_header config.
        const sorted = [...(rows ?? [])].sort((a, b) =>
          Number(b.IsDefault) - Number(a.IsDefault),
        );
        this.methods.set(sorted);
      },
      'Failed to load payment methods.',
    );
  }

  setDefault(m: UserPaymentMethod): void {
    this.run(
      this.service.setDefault(m.Id),
      () => {
        this.methods.update((list) =>
          list.map((row) => ({ ...row, IsDefault: row.Id === m.Id })),
        );
        this.defaultChanged.emit(m);
      },
      'Failed to set default.',
    );
  }

  remove(m: UserPaymentMethod): void {
    if (!this.confirmRemove()) return this.detach(m);
    this.prompt.ask({
      title: this.confirmRemoveTitle(),
      message: [this.nameOf(m), m.LastFour && `•••• ${m.LastFour}`].filter(Boolean).join(' '),
      action: this.confirmRemoveAction(),
      destructive: true,
    }, () => this.detach(m));
  }

  /** The brand's display name, or its code when neither map names it. */
  nameOf(m: UserPaymentMethod): string {
    const code = m.Brand || m.MethodType;
    return this.brandNames()[code] ?? BRAND_NAMES[code] ?? code;
  }

  private detach(m: UserPaymentMethod): void {
    this.run(
      this.service.remove(m.Id),
      () => {
        this.methods.update((list) => list.filter((row) => row.Id !== m.Id));
        this.removed.emit(m);
      },
      'Failed to remove.',
    );
  }

  iconFor(m: UserPaymentMethod): string {
    switch (m.MethodType) {
      case 'card':       return 'credit_card';
      case 'bank':       return 'account_balance';
      case 'apple_pay':
      case 'google_pay':
      case 'wallet':     return 'wallet';
      default:           return 'credit_card';
    }
  }
}
