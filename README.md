# @nauticana/sail

A shared Angular component library for building CRUD-based admin frontends. Provides table management, form handling, navigation, authentication, two-factor authentication, and trusted device management — all driven by metadata from a [keel](https://github.com/nauticana/keel) Go backend.

> **Compatibility:** sail v1.2.0 and later require Angular 22; v1.2.17 and later require Angular 22.3.3. sail and keel are versioned in lock-step. The current line is **sail v1.2.x ↔ keel v1.3.0 and later**; sail v1.2.14 adopts Scout v1.3.18 (the Studio Skills tab and the tool and skill versions of a release; no newer keel), sail v1.2.13 adopts keel v1.3.21 (partner staff; the audit log needs keel v1.3.20), sail v1.2.11 adopts keel v1.3.18 (WebSocket tickets; `RealtimeService` needs keel v1.3.18), sail v1.2.10 adopts keel v1.3.14 (report charts), sail v1.2.9 adopts keel v1.3.12 (the public country and state catalog), sail v1.2.8 adopts keel v1.3.6 (the platform's approval policy routes; keel v1.3.7 changes no API sail uses), sail v1.2.7 adopts keel v1.3.5 (approval policy routes), sail v1.2.6 adopts keel v1.3.4 (CSV export of a generic list), sail v1.2.4 adopts keel v1.3.3 (document subjects and language) and Scout v1.3.2 (`assignment_ref` on a turn), restoring a release under an enterprise governance source needs Scout v1.3.1, sail v1.2.0 adopts keel v1.2.135 to v1.3.0 and Scout v1.3.0 (64-bit integers as JSON strings, `minSpecial`, foreign keys to a unique key, invite acceptance and delegation revocation authority, setup checkout currency and method types; keel v1.3.0 and v1.3.1 change no API sail uses), sail v1.1.47 adopts keel v1.2.131 (money columns declare their currency), sail v1.1.45 adopts keel v1.2.126 (a plan change takes the offer), sail v1.1.43 adopts keel v1.2.125 (plan-change overages), sail v1.1.42 adopts keel v1.2.118 (RFC 3339 timestamps, `X-Time-Zone`), sail v1.1.41 adopts keel v1.2.117 (scheduled plan changes), sail v1.1.39 and v1.1.40 adopt keel v1.2.115 (usage captions, provider-managed subscriptions, the connect disconnect route), sail v1.1.37 adopts keel v1.2.114 (scopes validated against a constant list), sail v1.1.36 adopts keel v1.2.113 (API key expiry, caller-aware scope policy), sail v1.1.35 adopts keel v1.2.112 (minor-unit money, the `currency` catalog, OAuth grant routes), sail v1.1.33 adopts keel v1.2.106 (`prompt` on the login page, new-device step-up, sign-in sessions), sail v1.1.32 adopts keel v1.2.101 (the OAuth connect callback ticket), sail v1.1.31 adopts keel v1.2.100 (tenant single sign-on, DNS and HTTP-file domain verification), sail v1.1.30 adopts keel v1.2.99 (password routes; a password change signs out), sail v1.1.29 adopts keel v1.2.94 (signup: confirmation signs in, partner setup, sign-in hand-off code), sail v1.1.28 adopts keel v1.2.93 (absolute `return` for the OAuth hand-off), sail v1.1.18 adopts keel v1.2.58 (refresh-token rotation, `/public/logout`, setup intents, the realtime hub), the agency components in sail v1.1.14 require keel v1.2.41 (sail v1.1.9 needs keel v1.2.16 for the OAuth-connect layer). Earlier lines: **sail v1.1.x ↔ keel v1.2.x** (Angular 21), **sail v0.5.x ↔ keel v0.5.x**, **sail v0.6.x / v0.7.x ↔ keel v0.7.x**, **sail v0.8.x ↔ keel v0.8.x**, **sail v0.9.x ↔ keel v0.9.x**. Newer sail releases extend the contract — older keel servers reject unknown endpoints with HTTP 404 / 400. The v0.8.x line additionally ships the `table_action` framework (per-table custom buttons surfaced in `TableList` / `TableSearch` / `TableEdit` / `TableDetail`); see the [Migrating to v0.7.0 §5 — TableAction](#migrating-to-v070--payout-user-payment-methods-table-actions) section for the seed shape (basis `table_action` + `authorization_object` + `authorization_object_action` rows) and the [keel/README Table Actions](https://github.com/nauticana/keel#table-actions) section for backend wiring via `handler.WrapTableAction`.

**Recent additions:** `BaseAuthService.acceptToken(jwt)` — adopt an externally-minted JWT (registration / SSO-handoff flows) and run the full post-login sequence (store under the canonical `jwt` key, load appdata, init routes); apps must use this instead of writing `localStorage` directly. `BaseRestService.analytic<T>(endpoint, params?)` — GET a keel `analytic/<endpoint>` report and return its rows. `passwordPolicyValidator` + `BaseAuthService.ensurePasswordPolicy()` — validate passwords against keel's policy (via `SailGuiConfig.passwordPolicyUrl`); see Configuration reference.

> **v1.1.10 is a breaking release.** The base classes migrated to signals (`records()`, `editableRecord()`, `isNew()` …), `login()`/`loginWithGoogle()` now return Observables, CRUD errors are typed `SailApiError`, `BaseView` split into read-only `BaseView` + `AbstractEditableView`, the decorators are renamed `IsSailString`/`IsSailNumeric`, and `configureRestUrls()` is finally safe to call from a subclass constructor. The complete old→new mapping is machine-readable in [`migration_guide.json`](migration_guide.json). Consumers must fully migrate before pushing to test or prod.

## What it provides

| Category | Exports |
|----------|---------|
| **Table components** | `TableList`, `TableSearch`, `TableEdit`, `TableDetail`, `TableLookup`, `TableReport`, `ReportChart` |
| **Form components** | `DynamicField`, `RecordForm`, `TableForm` |
| **Navigation** | `Navigation` (sidenav + toolbar with menu, responsive) |
| **Login** | `LoginComponent`, `RegisterComponent`, `ChpassComponent`, `ConfirmRegisterComponent`, `ConfirmChpassComponent` |
| **Security** | `TwoFactorSetupComponent`, `TwoFactorVerifyComponent`, `TrustedDevicesComponent`, `SessionsComponent`, `ApiKeysComponent`, `ConnectedAppsComponent`, `AccountDeletionComponent` |
| **Account** | `MyAccountComponent` (self-service hub), `ProfileEditorComponent` (name/locale immediate; email/phone verify-before-apply; a failed load offers "Try again", and Save waits for the profile) |
| **Auth** | `ConsentGateComponent`, `OtpInputComponent`, `HumanChallengeComponent`, `SocialLoginComponent`, `SsoLoginComponent`, `SsoReturnComponent` |
| **Billing** | `PlanSelectorComponent`, `PriceSelectorComponent`, `CheckoutButtonComponent`, `PaymentMethodsComponent`, `PortalButtonComponent`, `UsageMeterComponent`, `StatusChipComponent`, `TrialBannerComponent`, `ScheduledChangeBannerComponent`, `SeatSelectorComponent`, `DunningBannerComponent` |
| **Dashboard** | `DashboardShellComponent`, `DataCardComponent`, `StatTileComponent`, `LockedOverlayComponent`, `ActionCenterComponent`, `EntitySelectorComponent`, `VerificationFlowComponent` |
| **Payout** | `PayoutProviderOnboardingComponent`, `PayoutBankInfoFormComponent` |
| **Agency** | `AgencyClientsComponent`, `AgencyStatusBannerComponent`, `AgencyAcceptComponent`, `AgencyEarningsSummaryComponent`, `CommissionLedgerComponent`, `AgencyPayoutHistoryComponent`, `AgencyPayoutProfileComponent` |
| **Notifications** | `NotificationCenterComponent`, `NotificationInboxService` |
| **Partner** | `PartnerStaffComponent`, `StaffInviteAcceptComponent`, `AuditLogComponent`, `PartnerStaffService`, `SignedUploadService` |
| **Documents** | `DocumentUploadComponent`, `PartnerDocumentsComponent`, `DocumentReviewQueueComponent`, `PartnerDocumentService` |
| **Payments / SCA** | `UserPaymentMethodsComponent`, `ScaConfirmComponent`, `ScaConfirmer` (port), `SCA_CONFIRMER` (token) |
| **Services** | `BaseAuthService` (OTP / social / push / deleteAccount / logoutEverywhere / profile: `getProfile`, `updateProfile`, `request`+`confirmEmailChange`, `request`+`confirmPhoneChange`), `BillingService`, `AgencyService`, `BackendService`, `PayoutService`, `UserPaymentMethodService`, `PartnerDocumentService`, `NotificationInboxService`, `TablePreferences`, `loadScript()`, `authInterceptor`, `apiResponseInterceptor` |
| **Abstracts** | `BaseTable`, `BaseForm`, `BaseView`, `AbstractEditableView`, `BaseAsync`, `BaseRestService` |
| **Config** | `SAIL_GUI_CONFIG`, `SailGuiConfig`, `configureRestUrls()` |
| **Models** | `ApplicationData`, `TableDefinition`, `SiudAction`, `ApplicationMenu`, `ConstantValue`, `UserAccount`, `RestReport`, `ReportParam`, `TablePrefs`, `SavedFilter`, `TrustedDevice`, `PublicPlan`, `PlanPrice`, `PaymentMethod`, `Subscription`, `PlanChangeResult`, `PlanOverage`, `Invoice`, `CheckoutRequest`/`CheckoutResponse`, `PortalResponse`, `UsageMeter`, `ChargeResult`, `UserPaymentMethod`, `TableAction`, `TableActionParameter`, `ReusableAccount`, `PayoutOnboardingSession`, `BankInfoFormValue`, `Currency`, `Country`, `OtpRequest`/`OtpResponse`, `SignupConsent`, `ConsentState`, `ConsentOption`, `SocialProvider`, `PushPlatform`, `InboxMessage`/`InboxPage`, `PartnerDocument`/`DocumentUploadRequest`, 2FA types, etc. |
| **Decorators** | `@IsSailString()`, `@IsSailNumeric()` (class-validator based) |
| **Utils** | `titleCase()`, `fromPriceLabel()`, `formatMinor()`, `parseMinor()`, `minorToDecimal()`, `CurrencyService`, `MoneyColumnService`, `sailMoney` pipe |

## Quick start

### 1. Install

sail is published on the public npm registry — no `.npmrc` or registry override needed:

```bash
npm install @nauticana/sail class-validator
```

This adds the following to your `package.json`:

```json
"dependencies": {
  "@nauticana/sail": "^1.0.0",
  "class-validator": "^0.15.1"
}
```

### 2. Configure tsconfig paths

Since sail ships raw TypeScript source, you need a path mapping so the Angular compiler can resolve and compile it. Add to your `tsconfig.json`:

```json
"paths": {
  "@nauticana/sail": ["./node_modules/@nauticana/sail/src/index"]
}
```

Apps that use the agent entry point (see [Agent UI](#agent-ui-v1120)) add a second mapping, `"@nauticana/sail/agent": ["./node_modules/@nauticana/sail/src/agent/index"]`. The package exposes only these two entry points; deep imports such as `@nauticana/sail/service/...` are not supported.

TypeScript 6 deprecates `baseUrl`; replace it with explicit `paths` entries such as these.

Suppress class-validator CommonJS warnings in `angular.json`:
```json
"build": {
  "options": {
    "allowedCommonJsDependencies": ["class-validator"]
  }
}
```

### 3. Create your AuthService

```typescript
// src/service/auth.service.ts
import { Injectable } from '@angular/core';
import { BaseAuthService, configureRestUrls } from '@nauticana/sail';
import { environment } from '../environment/environment';

@Injectable({ providedIn: 'root' })
export class AuthService extends BaseAuthService {
  constructor() {
    super();
    configureRestUrls(environment.httphost);
  }

  // Add project-specific auth methods here (e.g., loginWithGoogle override, OTP, etc.)
}
```

### 4. Bootstrap your app

```typescript
// src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { SAIL_GUI_CONFIG, BaseAuthService, authInterceptor, apiResponseInterceptor, TwoFactorVerifyComponent } from '@nauticana/sail';
import { AuthService } from './service/auth.service';
import { DashUser } from './component/dashboard/dash_user';
import { App } from './app/app';

bootstrapApplication(App, {
  providers: [
    provideZonelessChangeDetection(),
    provideHttpClient(withInterceptors([apiResponseInterceptor, authInterceptor])),
    provideRouter([]),
    { provide: BaseAuthService, useExisting: AuthService },
    {
      provide: SAIL_GUI_CONFIG,
      useValue: {
        opField: 'op_code',
        hiddenFields: ['op_code', 'PartnerId'],
        appTitle: 'My App',
        appLogoUrl: 'logo.png',
        dashboardComponent: DashUser,
        publicRoutes: [
          { path: 'login/local', loadComponent: () => import('@nauticana/sail').then(m => m.LoginComponent) },
          { path: 'login/register', loadComponent: () => import('@nauticana/sail').then(m => m.RegisterComponent) },
          { path: 'login/chpass', loadComponent: () => import('@nauticana/sail').then(m => m.ChpassComponent) },
          { path: 'login/2fa', component: TwoFactorVerifyComponent },
          { path: 'confirm/register', loadComponent: () => import('@nauticana/sail').then(m => m.ConfirmRegisterComponent) },
          { path: 'confirm/password', loadComponent: () => import('@nauticana/sail').then(m => m.ConfirmChpassComponent) },
        ],
        publicRouteLinks: [
          { label: 'Login', routerLink: '/login/local' },
          { label: 'Register', routerLink: '/login/register' },
        ],
        // Shown in the toolbar before Logout when logged in. Mount the matching
        // authenticated route to MyAccountComponent (its links expect
        // /account/2fa, /account/devices, /account/delete, /login/chpass).
        accountLink: { label: 'My Account', routerLink: '/account' },
        loginFooterLinks: [
          { label: 'Sign in with Google', routerLink: '/login/google' },
        ],
        // Map backend menu items to custom components
        menuItemRouteOverrides: {
          // 'external_connection': SocialConnectionComponent,
          // 'analytic/*': TableReport,
        },
      },
    },
  ],
});
```

> **Auth-loop breaker.** `authInterceptor` carries a built-in circuit breaker: after 5 `401`s on token-bearing keel API calls within 10s it opens for 30s and refuses those requests **locally** (never sent), so a stale/rejected session can't drive the app to hammer the API and the edge/CDN. Only `401` counts — a `403` is a legitimate permission denial, not a session failure. A later success **or accepting a new token** (login) closes it, so a freshly authenticated session is never blocked. No wiring needed beyond registering `authInterceptor`.

> **Time zone.** `authInterceptor` also sends `X-Time-Zone` (the browser's IANA zone, read once per page load) on every keel `/api/` and `/public/` request, signed in or not, so keel renders emails, notifications and exports in the user's zone (keel v1.2.118). Timestamps in responses are RFC 3339 UTC; render them with the `date` pipe, without a zone argument.

> **Phone-number change (opt-in).** `ProfileEditorComponent` and `MyAccountComponent` gate phone change behind a `phoneChangeEnabled` input (default `false`, since it needs an SMS provider — keel returns 503 without `Notify`). Enable it once your backend has SMS wired: `<sail-my-account [phoneChangeEnabled]="true" />` or `<sail-profile-editor [phoneChangeEnabled]="true" />`.

### 5. Create the root component

```typescript
// src/app/app.ts
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Navigation } from '@nauticana/sail';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Navigation],
  template: `<sail-navigation><span toolbar-title>My App</span></sail-navigation>`,
})
export class App {}
```

Place the application logo in the consumer's `public/` directory (for example,
`public/logo.png`) and set the same public URL in `appLogoUrl`. Sail displays it
in the sidenav toolbar (the main toolbar under `navigationLayout: 'top'`) as a link to `/`. When `appLogoUrl` is omitted, the link
falls back to `appTitle`, then to a home icon, so home navigation remains
available without requiring a library-owned brand asset. The consuming app may
also reuse that asset as its favicon:

```html
<link rel="icon" type="image/png" href="logo.png">
```

`navigationLayout: 'top'` renders each menu as a toolbar button opening its
items in a `mat-menu`, inside `<nav class="sail-navigation-menus">`; a handset
keeps the sidenav and its toggle.

### 6. Provide global styles

All sail components use `ViewEncapsulation.None` — they ship no CSS. Your project must provide a global stylesheet covering sail selectors.

**Required structural styles** (without these, the sidenav collapses and gets cut off). Add to your `src/styles.css`:

```css
.sidenav-container { height: 100vh; }
.sidenav { width: 250px; }
```

Key CSS classes used by components:

```
/* Layout */
.auth-container, .auth-card, .auth-header, .auth-title, .auth-form,
.auth-actions, .auth-footer, .auth-app-title, .auth-checkbox,
.auth-section-label, .auth-instructions, .form-row, .register-card,
.sail-navigation-home, .sail-navigation-logo, .sail-navigation-home-title,
.sail-navigation-menus

/* Feedback */
.auth-error, .auth-success, .geocode-status, .geocode-loading,
.geocode-success, .geocode-error

/* Tables */
.edit-container, .actions-bar, .tab-content, .empty-state, .empty-state__filters,
.detail-actions, .search-actions, .select-btn, .form-container,
.table-list__toolbar, .table-list--compact, .table-list__resize, .table-list__columns,
.table-list__column-option, .table-list__saved-filters, .table-list__body,
.table-list__body--split, .table-list__list, .table-list__pane, .table-list__pane-nav,
.table-list__row--open, .report-params, .report-presets,
.report-chart, .report-chart__plot, .report-chart__grid, .report-chart__baseline,
.report-chart__tick, .report-chart__label, .report-chart__series--<n>,
.report-chart__legend, .report-chart__swatch, .report-chart__notice

/* Navigation: hide .sail-skip-link until focused; .sail-main takes focus after navigation */
.sidenav-container, .sidenav, .toolbar-spacer, .sail-skip-link, .sail-main

/* Fields */
.field-editable, .field-readonly

/* State classes */
.deleted-record, .updated-record, .new-record

/* Buttons (replace deprecated Material color attributes) */
.primary, .accent, .warn, .current-device-badge

/* Security */
.twofactor-qr, .twofactor-backup, .backup-code-list,
.trusted-devices-table, .sessions-table
```

## How it works

sail follows a **metadata-driven** architecture. On login, the backend returns `ApplicationData` containing:

- **MainMenu** — menu structure with pages and permissions
- **Permissions** — role-based access control entries
- **TableDefinitions** — column metadata, types, validation rules, foreign keys
- **Apis** — REST endpoint mappings per table
- **ConstantCache / TableCache** — dropdown/lookup values

`BaseAuthService.initRoutes()` dynamically builds Angular routes from this metadata. Each menu item automatically gets a `TableSearch` or `TableList` route with the correct API endpoint and table metadata. Custom components can override specific menu items via `menuItemRouteOverrides` in the config.

Application controls can call `BaseAuthService.hasPermission(object, action, value)` for any backend grant. Table actions continue to use `canExecute()`.

## List pagination

keel REST list responses are paginated:

```json
{ "items": [...], "limit": 100, "offset": 0, "total": 12345 }
```

`BackendService.list<T>()` continues to return `Observable<T[]>` — sail unwraps `items` for you. Both list methods accept a typed `PageRequest` after the filter map. To access the metadata, use `listPaginated<T>()`:

```typescript
this.backend.listPaginated<MyRow>('orders', { Status: 'open' }, {
    limit: 50,
    offset: 0,
    orderBy: 'created_at DESC',
})
    .subscribe((page) => {
      this.rows.set(page.items);
      this.total.set(page.total);   // total rows matching the filter
    });
```

Default page size is 100, capped at 1000 server-side. Sail maps `limit`, `offset`, and `orderBy` to keel's `_limit`, `_offset`, and `_order` query controls. Existing callers that put those string controls in the filter map remain compatible; explicit `PageRequest` values take precedence.

### CSV export

Requires keel v1.3.4 with `RestHandler.Export` mounted at `…/<table>/export`. `TableList` shows an Export CSV button to a holder of `TABLE EXPORT` on the table (`BaseAuthService.canExport(tableName)`; keel grants it to no role by default). It downloads `<table>.csv` with every row matching the list's current filters, in its current order, not only the visible page. keel caps the rows at `max_export_rows`; when more matched, the list says so in `.table-list__notice`. A cross-origin API must send `Access-Control-Expose-Headers: X-Export-Truncated` for that notice to appear.

`BackendService.exportCsv(apiName, filter?, orderBy?)` returns `{ blob, truncated }` for a custom screen, and `saveBlob(blob, filename)` hands a blob to the browser's download flow.

## Generic screens: lists, edits, confirmations

- **List URL state.** `TableList` reads `_order` (`Column` or `Column DESC`, a visible column), `_limit` (one of the page sizes) and `_offset` as controls, never as filters, ignores invalid values, and writes them back on sort and page changes; sorting is server-side across all pages and resets the offset. Every other query parameter is a filter.
- **Layout.** `[layout]="'split'"` (or route data `layout: 'split'`) opens a record in an `aside.table-list__pane` beside the list instead of a dialog, with Previous and Next over the current page's rows. An existing record's key is in `_record` (key values, URI-encoded, comma-separated), so the URL deep-links to it and back and forward follow it; opening a record does not reload the rows. The pane hosts the list's `dialogComponent` with the dialog contract: `MAT_DIALOG_DATA` and a `MatDialogRef` whose `close(result)` saves through the list and `close()` closes the pane. Opening another record from the list with unsaved changes asks first; back and forward do not.
- **Columns, density and saved filters.** Columns opens `fieldset.table-list__columns` to hide and reorder columns; `button.table-list__resize` at a header's edge sets the `th` width by pointer or arrow keys (48 to 800 px; give the table `table-layout: fixed` to narrow a column below its content); Compact sets `.table-list--compact` on the table; Save filter stores the current filters under their captions, listed in `ul.table-list__saved-filters` to apply or remove, the newest 20 kept. `TablePreferences` keeps them per table in this browser's `localStorage`; provide a subclass of it (`read`, `write`) to keep them per user elsewhere. A sticky header is app styling: `sail-table-list thead th { position: sticky; top: 0; }`.
- **Loading and empty states.** While a request runs the list shows a `mat-progress-bar` and sets `aria-busy`; only the latest request may replace rows. With filters active the empty state reads "No {caption} match your search", lists the filters and offers Clear search (keeps sort and page size); otherwise it shows `[emptyMessage]` or "No {caption} yet".
- **Unsaved changes.** `BaseForm.hasUnsavedChanges()` is the dirty-state contract; `TableEdit` reports changed scalars and child rows marked insert, update or delete. Cancel and the dialog close button confirm before discarding. `TableList` delegates the contract to its open dialog, which stays open across navigation until `BaseAuthService.canDeactivate` decides; a custom dialog without the method keeps its behavior.
- **Confirmations and notices.** `PromptService.confirm({ title, message?, action, destructive? })` returns `Observable<boolean>` from a Material dialog; `ask(options, then)` runs `then` only on the action; `notify(message)` shows a snackbar. Deletes, revocations, discards, `TableAction.confirmMessage`, and the route guard use it; an ordinary save is not confirmed. Table views report failures in their `role="alert"` region through `reportError()`.
- **Invalid submit.** Primary actions stay enabled while a form is invalid; `submittable(control, scope)` marks it touched and focuses the first invalid field in `scope`. `<mat-error sailFieldError></mat-error>` (`FieldError`) shows the field's first validation error.
- **Read-only fields.** `DynamicField` renders read-only values with native `readonly`, so they stay focusable and copyable; a read-only boolean shows "Yes" or "No". The lookup button stays disabled.
- **Page shell.** `sail-navigation` renders a "Skip to content" link and wraps the outlet in `<main id="sail-main" tabindex="-1">`, focused after a path change (not on first load, a query-only change, or while the handset menu is open). Generated routes take the menu caption as their title, suffixed with `appTitle`.

## Reports

`TableReport` renders `rest_report_header` and its `rest_report_param` rows: a parameter with a `ConstantID` is a dropdown of that constant's values, the rest are inputs typed by `DataType`. When the report has two or more date or timestamp parameters without a constant, the first two in order are a range's start and end, and preset buttons (Today, Last 7 days, Last 30 days, This month, Last month, This year) fill them, a timestamp range from 00:00 to 23:59.

A report whose `ChartKind` is Bar, Line or Pie (keel v1.3.14) shows `<sail-report-chart>` above its table: `CategoryColumn` names the groups or slices and `Series` are the plotted columns, on one axis from zero. It draws SVG with no chart library. A bar or line chart plots the first 200 rows; a pie has a slice per positive value and folds those after the eighth into Other. Marks carry their value as hover text, two or more series get a legend, and the table stays the full, accessible view of the data. Each series is drawn in `currentColor` at its own opacity; an app gives series `n` a colour with `.report-chart__series--n { color: …; opacity: 1; }`. For a custom screen: `<sail-report-chart [kind] [rows] [category] [series] [format]>`.

## Money

keel stores money as integer minor units and serves the `currency` table (`code`, `caption`, `exponent`) as the only source of exponents. `formatMinor(minor, currency, exponent)` renders an amount; `Intl` supplies the symbol and grouping only. `parseMinor(text, exponent)` is the inverse for typed input: exact, `.` as the decimal point, returning minor units as an `Int64` string, `null` for malformed text, an amount outside the 64-bit range or more fraction digits than the exponent. Billing payloads (`PlanPrice`, `Subscription`, `Invoice`) carry `exponent` beside their `…Minor` fields, so they render without a catalog: `{{ invoice.totalMinor | sailMoney:invoice.currency:invoice.exponent }}`. Amounts without an exponent, such as the agency ledger, use `{{ minor | sailMoney:currency }}`: the pipe loads the catalog once through `CurrencyService` (generic REST `currency`, so the role needs `TABLE SELECT currency`), renders `''` until it arrives, and throws for a code the catalog lacks rather than guessing decimals.

Metadata-driven screens need no pipe. A column keel marks with `TableColumn.CurrencyPath` (seeded in `column_display_attribute.currency_path`, keel v1.2.131) is money: `TableList`, `TableDetail`, `TableLookup`, `TableReport` and the read-only form show it at the exponent of the row's currency, and the edit field takes a decimal (`12.50`, `.` as the point) with the currency code as suffix, storing minor units. `MoneyColumnService` follows the path: a sibling column (`currency`) reads the row, a dotted path (`invoice.currency`) reads the parent row a child grid is nested under, or fetches each ancestor once through its generic REST api and re-renders when it arrives. A cell is empty until the currency and the catalog are known, so the role needs `TABLE SELECT` on the ancestor tables and on `currency`. `TableReport` matches its rows' SQL column names against `[tableName]`'s columns. `minorToDecimal(minor, exponent)` is `parseMinor`'s inverse.

## Backend-driven constant captions

`LabelService` loads one caption map from the backend-provided `ApplicationData`: a keel `constant_value` domain from `ConstantCache` by constant id, or a catalog table registered in `foreign_key_lookup` from `TableCache` by table name. `sailCaption` is the pipe form: `{{ code | sailCaption:'constant_id' }}`. The domain is the backend `constant_id` (for example `ride_type`), not a locale: keel's constant catalogue does not contain a language column. It does not call generic `constant_value` CRUD, which is normally restricted to administrative roles.

```typescript
this.labels.loadLabels('ride_type').subscribe(() => {
  this.rideTypeCaption.set(this.labels.getLabel('ride_type', ride.type));
});
```

Concurrent loads share one application-data subscription, completed domains stay cached, and application-data failures can be retried. `getLabel` falls back to the raw key; `requireLabel` throws instead, for values that must not render as a raw code. `options(domain)` returns every `{code, caption}` of a loaded domain, sorted by caption, for picklists.

## Status-filtered API errors

Pass an optional status allowlist when backend detail is safe to show only for selected responses. Other HTTP statuses return the caller's generic fallback:

```typescript
errorDetail(error, 'Could not save.', [400, 409]);
```

## Configuration reference

```typescript
interface SailGuiConfig {
  opField: string;                    // Operation field name (default: 'op_code')
  hiddenFields: string[];             // Fields hidden from forms (default: ['op_code', 'PartnerId'])
  appTitle?: string;                  // Shown on login pages
  appLogoUrl?: string;                // Public logo URL used by the navigation home link
  googleMapsApiKey?: string;          // For RegisterComponent geocoding
  humanVerifier?: { provider, siteKey }; // Challenge widget for registration (see Human verification)
  dashboardComponent?: Type<any>;     // Component for /dashboard route
  publicRoutes?: Routes;              // Routes available before login
  publicRouteLinks?: RouteLink[];     // Links shown in toolbar when logged out
  navigationLayout?: 'side' | 'top';  // Menus in the sidenav (default) or the toolbar
  loginFooterLinks?: RouteLink[];     // Extra links below login form
  extraRoutes?: (data) => Routes;     // Dynamic routes from ApplicationData
  menuItemRouteOverrides?: {          // Map RestUri to custom component
    [restUriPattern: string]: Type<unknown>;  // Supports 'exact' and 'prefix/*'
  };

  // Social / consent / account-deletion config
  googleClientId?: string;            // Google Identity Services client ID
  appleServiceId?: string;            // Apple Services ID
  appleRedirectUri?: string;          // Apple Sign-In redirect URI
  privacyPolicyUrl?: string;          // Linked from ConsentGateComponent and the login footer
  termsUrl?: string;                  // Linked from the SMS-consent disclosure and the login footer
  defaultPolicyVersion?: string;      // Content hash of the deployed policy
  defaultPolicyLanguage?: string;     // ISO 639-1 fallback language
  accountDeletedRoute?: string;       // Route after account deletion (default '/login/local')
  passwordPolicyUrl?: string;         // Public route serving keel's password policy (see below)
  oauthServerUrl?: string;            // Base URL of keel's OAuth authorization server (see below)
  allowedReturnHosts?: string[];      // Hosts a post-login ?return= may name
  passwordLogin?: boolean;            // Password form on <sail-login>, change-password link on <sail-my-account> (default true)
  ssoLogin?: boolean;                 // Shows organization sign-in on <sail-login> (see Tenant single sign-on)
  ssoErrorMessages?: Partial<Record<SsoErrorCode, string>>; // Rewords single sign-on errors
}
```

### Password-policy validation

**OAuth sign-in hand-off (v1.1.28, keel v1.2.93).** When the login page is opened with
`?return=<absolute authorize URL>` and both `oauthServerUrl` and `allowedReturnHosts` are set,
sail posts `{"return": <raw value>}` with the bearer JWT to
`{oauthServerUrl}/oauth/session/handoff` and then leaves the SPA with a full navigation to the
`redirect` keel answers. This runs after a sign-in, and from `loadStoredSession()` when a user
who is already signed in opens a `/login` route; a 401 rotates the refresh token once and retries. keel sets the authorization server's own HttpOnly cookie while
redeeming that URL; sail does not opt into cross-origin cookies or send a CSRF token. A
`return` whose host is not in `allowedReturnHosts`, or a `redirect` outside `oauthServerUrl`'s
origin, is not followed. Failures set `BaseAuthService.sessionHandoffError` (rendered by
`<sail-login>`) and never redirect: 400 means keel rejected the return URL, 401 means the user
signs in again to retry. The authorization server must allow the SPA origin by CORS.

With `prompt=login` or `prompt=select_account`, `<sail-login>` holds back the stored session and
offers sign-out (`isLoggedIn` stays false); account selection also offers `continueSession()`. A
fresh sign-in, including its 2FA step, keeps the hand-off query. Any sign-in revokes the refresh
token it replaces.

Set `passwordPolicyUrl` to the app's public route for keel's `PublicHandler.GetPasswordPolicy`
(e.g. `'/public/v1/auth/password/policy'`). `BaseAuthService.ensurePasswordPolicy()` fetches it
once into the `passwordRules` signal, and `passwordPolicyValidator(() => auth.passwordRules())`
validates new-password inputs against the real policy before submit (`passwordPolicyHint(rules)`
builds the matching hint text). Built into `chpass` / `confirm-chpass`; reuse in app signup forms.
Omit the URL to skip client-side policy checks. The server stays the authoritative gate.

## 64-bit integers

keel v1.2.135 sends every 64-bit integer (snowflake ids, money in minor units, unbounded counts) as a JSON string, so an id above 2^53 keeps every digit; bounded values such as exponents, display orders and seats stay numbers. sail types those fields as `Int64` (a decimal `string`) and keeps ids as strings end to end: compare them as strings and never pass them through `Number`. `toSafeInteger(value)` turns a count or amount into a number for arithmetic and throws when it is not a safe integer; `isInt64(value)` checks the decimal text; `isPresentId(value)` is true for an id above zero, since keel sends an unset id as `'0'` or omits it; `compareInt64(a, b)` orders two values exactly. An `int8` column's metadata `DataType` is `bigint`: forms post its value as the exact digits.

## Backend endpoints (keel v1.0)

| Endpoint | Purpose |
|----------|---------|
| `POST /public/login/local` | Username/password login with 2FA + trusted-device support |
| `POST /public/login/google` | Gmail OAuth-code login (legacy; prefer `/public/login/social`) |
| `POST /public/login/social` | ID-token social login (Google, Apple) |
| `POST /public/otp/send` | Send OTP code to phone or email; returns opaque `otpToken` |
| `POST /public/otp/verify` | Verify OTP code with `otpToken`, returns JWT |
| `POST /public/otp/resend` | Re-issue OTP for an existing `otpToken` |
| `POST /public/2fa/verify` | Login-time TOTP or emailed step-up code verification (uses `loginToken`) |
| `POST /public/2fa/backup-verify` | Login-time backup-code verification |
| `POST /public/register` | Start a signup from a `PartnerRegistration`; emails the confirmation code |
| `POST /public/register/confirm` | Confirm `?email=&code=`; answers session tokens and the partner result (`confirmRegister`) |
| `POST /public/register/exchange` | Trade a single-use hand-off `{code}` for a session (`exchangeHandoff`) |
| `POST /api/register/partner` | Create the signed-in user's partner from a `PartnerSetup` (`createPartner`) |
| `POST /public/password/change` | Change `{username, old_password, new_password}` (`chpass`); keel revokes every refresh token |
| `POST /public/password/forgot` | Email a reset code for `{username}` (`forgotPassword`) |
| `POST /public/password/reset` | Set the new password from `{username, code, new_password}` (`confirmChpass`); revokes every refresh token |
| `POST /public/token/refresh` | Rotate `{refreshToken}` → new `{token, refreshToken}`; 401 ends the session |
| `POST /public/logout` | Revoke `{refreshToken}` (called by `BaseAuthService.logout()`) |
| `GET /public/ws` | keel realtime hub handshake (`RealtimeService`; single-use `?ticket=`) |
| `POST /api/ws/ticket` | Mints `{ticket, expiresIn}` for one handshake (keel v1.3.18) |
| `GET /api/config/appdata` | Metadata (menus, permissions, table definitions) |
| `POST/GET/DELETE /api/{version}/{table}/list\|get\|post\|delete` | CRUD operations (paginated `list`) |
| `POST /api/user/2fa/setup` | Generate TOTP secret, QR URI, and backup codes — **requires re-auth** |
| `POST /api/user/2fa/verify` | Confirm 2FA setup by verifying TOTP code |
| `POST /api/user/2fa/disable` | Disable 2FA — **requires password + current TOTP code** |
| `GET /api/user/trusted-device/list` | List trusted devices |
| `POST /api/user/trusted-device/revoke` | Revoke a trusted device |
| `GET /api/user/sessions` | The caller's live sign-in sessions (`getSessions`) |
| `POST /api/user/sessions/revoke` | Sign out one session `{id}` (`revokeSession`); 404 `session_not_found` |
| `POST /api/user/logout-everywhere` | Sign out of all devices — **requires re-auth** |
| `DELETE /api/user/account` | Soft-delete the caller's account — **requires re-auth** |
| `GET /api/notifications` | Notification inbox page — `?before=<id>&limit=<n>`, newest first (keel v1.2.71) |
| `POST /api/notifications/mark_read` | Mark one message read — `{"id": "<id>"}` |
| `POST /api/notifications/mark_all_read` | Mark the caller's whole inbox read |
| `POST /api/push/register` | Register an FCM / APNs token |
| `POST /api/push/revoke` | Revoke an FCM / APNs token |
| `POST /api/billing/checkout` | Create provider-hosted checkout session — **JWT-gated, allowlist-validated** |
| `POST /api/billing/setup-intent` | Provider setup intent for on-device card capture (`BillingService.createSetupIntent()`) |
| `GET /public/plans` | Subscription plan catalog (unauthenticated) |
| `GET /public/countries`, `GET /public/countries/{code}/states` | Country and state catalog (unauthenticated; `GeoCatalogService`) |
| `GET /api/billing/subscription` | Active subscription for the partner |
| `POST /api/billing/subscription/cancel` | Cancel auto-renew |
| `GET /api/billing/invoices` | Invoice history |
| `GET /api/billing/payment-methods` | Saved payment methods |

Device registration happens within `/public/2fa/verify` when `trustDevice=true`. Since **keel v0.9 / sail v0.9.0**, the trusted-device credential is a server-minted `keel_td` cookie (HttpOnly + Secure + SameSite=Strict) — not a client-supplied fingerprint. sail sets `withCredentials: true` on every session-minting call (password, Google, social, OTP, 2FA and backup verify, registration confirm and exchange) so this cookie and keel's `keel_device` cookie (keel v1.2.106: a recognized device gets no new-device notice or step-up) round-trip; see [Enabling 2FA → Cross-origin cookie requirement](#cross-origin-cookie-requirement) below.

## Enabling 2FA in your project

Add the 2FA verification route to your `publicRoutes` config:
```typescript
import { SessionsComponent, TrustedDevicesComponent, TwoFactorSetupComponent, TwoFactorVerifyComponent } from '@nauticana/sail';

// In publicRoutes:
{ path: 'login/2fa', component: TwoFactorVerifyComponent }

// In extraRoutes or authenticated routes (optional — for user self-service):
{ path: 'security/2fa', component: TwoFactorSetupComponent }
{ path: 'security/devices', component: TrustedDevicesComponent }
{ path: 'security/sessions', component: SessionsComponent }
```

The login flow redirects `twoFactorRequired` responses to `/login/2fa`. With `twoFactorMethod: 'email'`, the page explains the new-device check and hides device trust and backup codes. Sign-in refusals `signin_network` and `stepup_unavailable` have user-facing messages.

`SessionsComponent` (`<sail-sessions>`) lists the sessions with their `sign_in_method` captions, marks the current one, and signs out any other.

`ApiKeysComponent` (`<sail-api-keys [scopes] [scopeDomains] [expiryWarningDays]>`) lists the partner's keys and uses the backend-provided `generate` and `restrict` table actions; controls appear only for granted actions. Offer scopes as `LabelOption[]` or as constant domains whose values the component loads, leaving out those the caller may not mint; with none, keel's `ScopePolicy` supplies them. A key may carry an expiry, shown in its own column; an active key within `[expiryWarningDays]` (default 14, zero turns it off) of it is marked "expires soon", a lapsed one "expired" (class `api-keys__lapse`). The Last used column is when the key last authenticated, such as an outside worker's last contact. The role also needs generic `SELECT` and `DELETE` grants to list and revoke keys. `ConnectedAppsComponent` (`<sail-connected-apps>`) lists and disconnects OAuth clients through keel's `GrantHandler` routes (v1.2.112, `RestURL.oauthGrantsURL` and `oauthGrantRevokeURL`).

### Cross-origin cookie requirement

The "trust this device" feature (keel v0.9+) is backed by a server-set HttpOnly cookie named `keel_td`. The lifecycle is entirely server-driven:

1. On `POST /public/2fa/verify` with `trustDevice: true`, keel mints a 32-byte secret, stores its SHA-256, and returns the raw secret to the browser **only** as a `Set-Cookie: keel_td=…` header (never in the JSON body).
2. On the next `POST /public/login/local` (or `/public/login/gmail`), the browser sends the `keel_td` cookie back, keel hashes it, finds the matching row, and **skips the 2FA prompt**.

For the browser to store and resend that cookie, the requests must be credentialed. sail already sets `withCredentials: true` on these calls — **you do not add this in your app code**. But the keel backend must permit credentialed CORS, or the browser drops the cookie and every login re-prompts for 2FA:

- **Same-origin** deployments (SPA served from the same host as the API) work with no extra config — credentialed same-origin requests are always allowed.
- **Cross-origin** deployments (SPA on a different host/port than the API) require the keel `HttpBackend` to set:
  - `AllowCredentials: true` → emits `Access-Control-Allow-Credentials: true`
  - `Origin` = the **exact** SPA origin (e.g. `https://app.example.com`). A wildcard `*` is rejected by the browser for credentialed responses — keel's CORS layer enforces this.

If "trust this device" appears to do nothing (user is 2FA-prompted on every login despite checking the box), the cause is almost always a missing `AllowCredentials` / wildcard-origin on the backend — open devtools and confirm the `keel_td` cookie is actually set after a successful verify.

### Session token storage

The session JWT, the refresh token, and the short-lived `loginToken` are kept in `localStorage` (the trusted-device secret is the only HttpOnly cookie). This is a deliberate trade-off for a token-based SPA, but it means any XSS in the consuming app can read the session token. Harden accordingly: ship a strict `Content-Security-Policy`, keep third-party script surface minimal, and prefer short JWT lifetimes on the keel side — refresh rotation makes short lifetimes free for the user.

### Refresh-token rotation

Every keel login response (keel v1.2.57+) carries `refreshToken` beside `token`; `completeLogin` stores both. When an authenticated call answers 401, `authInterceptor` calls `BaseAuthService.refreshSession()` — one shared `POST /public/token/refresh` per burst — stores the rotated pair and replays the request with the new JWT. A 401 from the refresh itself (revoked, expired, already rotated) clears the session and lands on `login?sessionExpired=true`; any other refresh failure keeps the session and lets the 401 count toward the circuit breaker. `logout()` posts the refresh token to `/public/logout` before clearing local state. `acceptToken(token, refreshToken?)` accepts the pair for handoff flows. No wiring beyond registering `authInterceptor`.

A successful `chpass()` or `confirmChpass()` clears any current session and lands on `login?passwordChanged=true`, where `<sail-login>` asks the user to sign in with the new password.

### Realtime

`RealtimeService` (root-provided) is the client for keel's `realtime.Hub`. `connect()` opens `RestURL.realtimeURL` (`/public/ws`) on the configured backend host with a single-use ticket from `POST` `RestURL.realtimeTicketURL` (`/api/ws/ticket`), so the access token never appears in a URL. It requests a new ticket and re-subscribes every channel on each reconnect, retries a failed ticket request or handshake with backoff, and stops when no session is stored; call `connect()` again after the next sign-in. The backend needs keel v1.3.18 with `WebSocketHandler.Tickets` set and its `GetAuthRoutes()` mounted. `channel<T>(name)` returns the payloads keel broadcasts on that channel; `userFrames<T>()` returns payloads addressed to the user, including keel's `{op: "notification"}` frames; `send(frame)` forwards an application frame to the hub's `OnMessage`. A subscription keel's `CanSubscribe` rejects is logged and exposed on `lastError`. Channel names and payload shapes are app-owned.

## Billing

sail ships a shared `BillingService` and ten billing components backed by keel's payment endpoints (see [keel/SHARED_PAYMENT.md](https://github.com/nauticana/keel/blob/main/SHARED_PAYMENT.md) for the provider contract — Stripe by default, pluggable).

### Service

```typescript
import { BillingService } from '@nauticana/sail';

@Component({ /* ... */ })
export class PricingPage {
  private billing = inject(BillingService);

  readonly plans = toSignal(this.billing.listPlans(), { initialValue: [] });
  readonly sub   = toSignal(this.billing.getSubscription());
}
```

| Method | Endpoint | Returns |
|--------|----------|---------|
| `listPlans()` | `GET /public/plans` | `Observable<PublicPlan[]>` |
| `createCheckout(req)` | `POST /api/billing/checkout` | `Observable<CheckoutResponse>` |
| `getSubscription()` | `GET /api/billing/subscription` | `Observable<Subscription>` |
| `cancelSubscription()` | `POST /api/billing/subscription/cancel` | `Observable<void>` |
| `changePlan(planId, offer?)` | `POST /api/billing/subscription/change` | `Observable<PlanChangeResult>` |
| `checkChange(planId)` | `POST /api/billing/subscription/change/check` | `Observable<{ overages: PlanOverage[] }>` |
| `setSeats(seats)` | `POST /api/billing/subscription/seats` | `Observable<void>` |
| `listInvoices()` | `GET /api/billing/invoices` | `Observable<Invoice[]>` |
| `listPaymentMethods()` | `GET /api/billing/payment-methods` | `Observable<PaymentMethod[]>` |
| `createPortalSession()` | `POST /api/billing/portal` | `Observable<PortalResponse>` |
| `listUsage()` | `GET /api/billing/usage` | `Observable<UsageMeter[]>` |

`cancelSubscription()`, `changePlan()` and `createPortalSession()` answer 403 (keel v1.2.89)
unless the user holds `PARTNER_PLAN_SUBSCRIPTION` `CANCEL` / `CHANGE` / `PORTAL`, seeded for
`PARTNER_ADMIN`. Test a failure with `isPermissionDenied(err)` and report it as not permitted;
`<sail-portal-button>` does.

### Components

**Plan picker** — pure presentational, no API calls:
```html
<sail-plan-selector
    [plans]="plans()"
    [selected]="selectedPlan()"
    [features]="{ PRO: ['Unlimited users', '24/7 support'] }"
    (selectionChange)="selectedPlan.set($event)">
</sail-plan-selector>
```

**Offer / price picker (v1.0.5)** — a plan no longer has a single price. keel v1.0.5 sells per-plan **offers** in the `subscription_plan_price` table (billing cycle × commitment term, each with its own `provider_price_id`), surfaced as `PublicPlan.prices: PlanPrice[]`. The customer picks an offer **at checkout**; its `priceId` is what flows to `<sail-checkout-button>`:

```html
<sail-price-selector
    [prices]="selectedPlan().prices ?? []"
    [selected]="offer()?.priceId"
    (selectionChange)="offer.set($event)">
</sail-price-selector>
```

`<sail-price-selector>` is presentational (a `radiogroup` of offers), formats each `amountMinor` at the offer's `exponent`, and maps PERIOD_TYPE codes to copy via `[cycleLabels]`. It emits the full `PlanPrice` so you keep the chosen terms, not just the id.


**Checkout button** — calls `createCheckout()` and redirects to the provider-hosted URL. Feed it the chosen offer's `priceId`:
```html
<sail-checkout-button
    [priceId]="offer()!.priceId!"
    [mode]="'subscription'"
    [successUrl]="'https://app.example.com/billing/done'"
    [cancelUrl]="'https://app.example.com/billing'"
    [email]="userEmail">
</sail-checkout-button>
```

For one-off charges use `[mode]="'payment'"`. For "save a card without charging" (Stripe SetupIntent), use `[mode]="'setup'"` and **omit** `[priceId]` — keel rejects a non-empty `priceId` in setup mode with 400. A setup session offers cards unless `[currency]` (ISO 4217) or `[paymentMethodTypes]` (provider codes such as `sepa_debit`) says otherwise (keel v1.2.138); keel answers 400 for an invalid value. `CheckoutRequest` carries the same optional `currency` and `paymentMethodTypes`. keel sets `metadata.user_id` from the session and overwrites a value the client sends.

> **keel allowlists** — `priceId`, `successUrl`, and `cancelUrl` must each match the server-side `AllowedPriceIDs` / `AllowedRedirectHosts` allowlists; otherwise the request is rejected with 400. Configure these on your keel deployment.

> **`AllowedRedirectHosts` matching** is hostname-only by default — entries without a colon (e.g. `app.example.com`) tolerate any port. Add an explicit port (e.g. `app.example.com:8443`) only when port-strict matching is intentional.

**Metadata stringification.** `CheckoutRequest.metadata` keys and values are typed as strings because that's what providers store. keel stringifies numeric and boolean metadata server-side, so a `partner_id: 42` written in your domain handler arrives back in webhook payloads as `"42"`. Stringify on the way in:

```typescript
metadata: {
  partner_id: String(partnerId),
  source:     'pricing-page',
}
```

**Payment methods** — lists saved methods with loading and empty states:
```html
<sail-payment-methods></sail-payment-methods>
```

### Registration → checkout flow

`RegisterComponent` offers Country and State as selects over keel's public catalog (`GeoCatalogService.countries()` and `states(country)`, keel v1.3.12 with `PublicHandler.Catalog` set) and sends the codes. State lists the chosen country's states and is required only when it has any.

`BaseAuthService.confirmRegister(email, code)` signs the user in from the tokens keel answers (keel v1.2.94), so no separate login follows. `ConfirmRegisterComponent` then sends the user to `resp.paymentUrl` when the backend returns `paymentRequired: true` with one; otherwise the post-login navigation applies.

A two-step signup registers the account alone (a `PartnerRegistration` without partner fields), then calls `createPartner(setup)` once signed in. It posts keel's `PartnerSetup` — application fields ride in `extra` — rotates the refresh token so the session carries the new partner, reloads appdata and routes, and emits `PartnerCreated`. When `paymentRequired` comes without a `paymentUrl`, the application's billing page opens the checkout. `exchangeHandoff(code)` completes a sign-in that arrived by redirect with keel's single-use code, including the 2FA step.

### `BaseAsync`

Both `CheckoutButtonComponent` and `PaymentMethodsComponent` extend `BaseAsync` — an abstract class that bundles `loading()`, `errorMessage()`, `successMessage()` signals and a `run(obs, onSuccess, fallbackError)` helper. Reuse it in your own async components:

```typescript
import { BaseAsync, BillingService } from '@nauticana/sail';

@Component({ /* ... */ })
export class MyWidget extends BaseAsync {
  private billing = inject(BillingService);

  cancel() {
    this.run(
      this.billing.cancelSubscription(),
      () => this.successMessage.set('Cancelled.'),
      'Could not cancel.',
    );
  }
}
```

Template:
```html
<button (click)="cancel()" [disabled]="loading()">Cancel plan</button>
@if (errorMessage()) { <div class="auth-error">{{ errorMessage() }}</div> }
@if (successMessage()) { <div class="auth-success">{{ successMessage() }}</div> }
```

`poll(source, periodS, onValue, { while?, fallbackError? })` refreshes a view: it requests `source()` now and again `periodS()` seconds after each answer or failure, stops when `while()` is false before the next request or the period (from backend metadata) is not positive, and is torn down with the component, a request in flight included. A failure sets `errorMessage()`; the next answer clears it. It returns a `PollHandle`: `now()` requests at once and restarts the period (after an input change or an action), `stop()` ends the poll.

### Suggested styles for billing components

Add to `src/styles.css` to match the rest of the library:
```css
/* Plan selector */
.plan-selector { display: flex; gap: 1rem; flex-wrap: wrap; }
.plan-card { flex: 1 1 220px; padding: 1rem; border: 1px solid #ccc; border-radius: 8px; }
.plan-selected { border-color: #1976d2; box-shadow: 0 0 0 2px #1976d2; }
.plan-caption { margin: 0 0 .5rem; }
.plan-price .plan-amount { font-size: 1.5rem; font-weight: 600; }
.plan-features { padding-left: 1.2rem; }

/* Payment methods */
.payment-methods-list { list-style: none; padding: 0; }
.payment-method { display: flex; justify-content: space-between; padding: .5rem 0; }
.payment-default-badge { font-size: .75rem; background: #e0e0e0; padding: 2px 8px; border-radius: 12px; }

/* Checkout button */
.checkout-button { display: flex; flex-direction: column; gap: .5rem; }
```

### Customer portal (v1.0.0)

`createPortalSession()` + `<sail-portal-button>` mirror checkout — POST `/api/billing/portal`, then redirect to the provider-hosted customer portal where the partner manages their payment method / subscription:

```html
<sail-portal-button [label]="'Manage billing'" [providerManaged]="sub()?.providerManaged ?? true" />
```

`Subscription.providerManaged` is false for a subscription the provider does not hold (no provider subscription or customer); the button then hides. Gate an app's cancel and plan-change actions on it too.

### Usage meters (v1.0.0)

`listUsage()` returns `UsageMeter[]` (`{ resource, caption, used, limit }`, matching keel's `UsageItem`); `<sail-usage-meter>` renders one progress bar per resource labelled by `caption` (a `limit < 0` shows "Unlimited"):

```typescript
readonly meters = toSignal(this.billing.listUsage(), { initialValue: [] });
```
```html
<sail-usage-meter [meters]="meters()"></sail-usage-meter>
```

### Redirect-action (v1.0.0)

A `TableAction` with `kind: 'R'` (redirect — the `constant_value` code) makes `BaseTable.executeAction` POST and then follow the returned `{ url }` instead of refreshing — so checkout / portal / any provider-hosted handoff can be declared as a basis `table_action` row with **no bespoke component**. The backend action handler returns `{ "url": "https://…" }`.

> **Response-shape contract.** The generic redirect-action path reads a bare `url` because it's polymorphic — one dispatch for checkout / portal / export / etc., where the action's identity lives in the metadata, not the payload. keel's `WrapTableAction` enforces no shape; your inner handler must return `{ url }`. The *typed* billing endpoints keep specific names instead (`createCheckout()` → `checkoutUrl`, `createPortalSession()` → `portalUrl`). So the same portal concept has two response shapes depending on the path: wire it as `<sail-portal-button>` (typed → `portalUrl`) **or** as a `table_action` redirect (generic → `url`), not both.

### Action parameters (v1.1.25)

An action with `parameters` (keel v1.2.75 `table_action_parameter`) opens a dialog before posting: one field per parameter, typed by `dataType` (`boolean` checkbox, numeric, `date`, `timestamp`, `file`, `secret` or `password` as a masked input posted as a string, otherwise text), or a dropdown when `lookupTable` names a table in the client cache (a `foreign_key_lookup` dropdown table); a numeric `dataType` still posts the chosen key as a number, and a `bigint` one as its exact digits. The dialog shows `confirmMessage` in place of the native prompt and posts `{...primaryKeyValues(record), ...values}`; empty optional values are left out. A `file` parameter turns the post into `multipart/form-data`, so a table-level `upload` action whose parameters are `file`, `document_type` (lookup `document_type`), `title`, … posts straight to keel's `DocumentHandler.Upload`. An action without parameters behaves as before.

### Status chip (v1.0.1)

`<sail-status-chip>` resolves a code to its caption from the client-cache `constant_value` dictionary — no per-app `@switch`. It defaults to the `subscription_status` domain (so `T` trialing / `X` past-due render with no app code) and works for any constant domain via `[domain]`. The code is exposed as `[attr.data-status]` so the app can colour the chip:

```html
<sail-status-chip [value]="sub()?.status"></sail-status-chip>
<sail-status-chip [value]="client.status" domain="agency_client_status"></sail-status-chip>
```

> Replaces a downstream app's hardcoded status `@switch` (e.g. seo's): captions are backend-authoritative — when a dictionary row is absent the raw code shows, never a fabricated label.

### Trial banner (v1.0.1)

`<sail-trial-banner>` shows "Trial ends in N days" from `Subscription.trialEnd`; it renders nothing when the value is empty, unparseable, or already past, so it can sit unconditionally in the template:

```html
<sail-trial-banner [trialEnd]="sub()?.trialEnd"></sail-trial-banner>
```

### Seat selector (v1.0.1)

`<sail-seat-selector>` is a presentational quantity stepper seeded from `Subscription.seats`. Feed the result into checkout (`[quantity]` / metadata) for new subs, or `BillingService.setSeats()` for an existing one:

```html
<sail-seat-selector [seats]="sub()?.seats ?? 1" [min]="1" (seatsChange)="seats.set($event)"></sail-seat-selector>
```

### Plan change vs first-time checkout (v1.0.1)

First-time checkout uses `<sail-checkout-button>` (provider-hosted). For an **existing** subscription, upgrade/downgrade is a distinct path — `BillingService.changePlan(planId, offer?)` routes to keel's `SubscriptionLifecycle.ChangePlan` via an endpoint the app exposes and answers `{ status: 'changed' | 'scheduled' }`: a scheduled change sets `Subscription.scheduledAt` and `scheduledPlanId`, and re-selecting the current plan cancels it. A paid target the partner exceeds (more live-counted resources than it allows) is refused with 409; call `checkChange(planId)` first to list each `PlanOverage` to remove. Wire the picker's selection to whichever path applies:

```typescript
onPlanPicked(planId: string) {
  this.sub() ? this.billing.changePlan(planId).subscribe() : this.startCheckout(planId);
}
```

`offer` (keel v1.2.126) is one of the target plan's `prices` — a `PlanPrice` fits — and moves the subscription to that billing cycle and term, on the same plan or another; omitted, keel keeps the current terms. For a paid subscriber whose plan sells more than one offer, show `<sail-price-selector>` and pass the chosen offer; `Subscription.billingCycle` marks the current one:

```html
@if ((currentPlan()?.prices?.length ?? 0) > 1) {
  <sail-price-selector [prices]="currentPlan()!.prices!" [selected]="offer()?.priceId"
      (selectionChange)="billing.changePlan(sub()!.planId, $event).subscribe()" />
}
```

`<sail-plan-selector>` varies its CTA copy by `PublicPlan.activationMode` ("Start trial" for `T`, "Subscribe" for `P`, "Activate" for `F`); override or extend via `[ctaLabels]="{ S: 'Add seats' }"`.

### Dunning banner (v1.0.1)

`<sail-dunning-banner>` shows only when `Subscription.status === 'X'` (past-due / keel `SetDunningState`), prompting the partner to update their card and deep-linking to the provider portal via an embedded `<sail-portal-button>`:

```html
<sail-dunning-banner [status]="sub()?.status" [providerManaged]="sub()?.providerManaged ?? true"></sail-dunning-banner>
```

### Scheduled change banner (v1.1.41)

`<sail-scheduled-change-banner>` shows while `Subscription.scheduledAt` is set: the ending plan, its end date and the plan that follows (captioned from `[plans]`), with a **Keep my plan** button that re-selects the current plan and emits `kept`:

```html
<sail-scheduled-change-banner [subscription]="sub()" [plans]="plans()" (kept)="reload()" />
```

### Compose a full Billing screen

A complete screen is the pieces above assembled over `BillingService` — no metadata CRUD (billing data is partner-scoped, read-mostly, money-formatted, with an external-redirect action, which `TableList`/`TableEdit` don't model):

```html
<sail-dunning-banner [status]="sub()?.status"></sail-dunning-banner>
<sail-trial-banner [trialEnd]="sub()?.trialEnd"></sail-trial-banner>
<sail-scheduled-change-banner [subscription]="sub()" [plans]="plans()" (kept)="reload()" />
<sail-status-chip [value]="sub()?.status"></sail-status-chip>
<sail-plan-selector [plans]="plans()" [selected]="sub()?.planId" (selectionChange)="onPlanPicked($event)"></sail-plan-selector>
<sail-price-selector [prices]="selectedPlan()?.prices ?? []" [selected]="offer()?.priceId" (selectionChange)="offer.set($event)"></sail-price-selector>
<sail-seat-selector [seats]="sub()?.seats ?? 1" (seatsChange)="seats.set($event)"></sail-seat-selector>
<sail-checkout-button [priceId]="offer()!.priceId!" [quantity]="seats()" [successUrl]="okUrl" [cancelUrl]="backUrl"></sail-checkout-button>
<sail-usage-meter [meters]="usage()"></sail-usage-meter>
<sail-payment-methods></sail-payment-methods>
<sail-portal-button [providerManaged]="sub()?.providerManaged ?? true" />
<!-- invoices: render listInvoices() rows directly -->
```

## Agent UI (v1.1.20)

Agent Studio and agent-conversation UI live in a secondary entry point, `@nauticana/sail/agent`. Nothing in it is exported from `@nauticana/sail`, so an app that never imports it bundles none of it. It needs no additional peer dependency. The wire types match Scout v1.3.18 (the `skills` feature and a release's `tools` and `skills` since sail v1.2.14, `assignment_ref` on a turn request since sail v1.2.4): every Go `int` or `int64` (ids, revisions, versions, sequences, cursors, counts, minor-unit amounts, `exponent`, an event's `v`) is an `Int64` string, compared with `compareInt64` and sent back as received; floats such as the model credit rates and the stream error `status` stay numbers.

```ts
import { AgentStudioService, PromptLanguageEditorComponent, TurnStream } from '@nauticana/sail/agent';
```

| Export | Purpose |
|---|---|
| `AgentStudioService` | Client for Scout's core Studio routes under `/api/agent-studio/` (fixed, unversioned paths): the `features` manifest, list, draft, settings, create, rename, archive, enable, test, publish, restore, reset, default, history, audit, release sections, models, plus the optional `governance` routes and `turn`, `holdTurn`, and `takeOverTurn` of `turn_control`. Models mirror the backend's JSON names. |
| `sail-studio-page` | Embeddable Studio: an agent rail grouped by `[groupBy]` (agent type by default; pass a function for workflow or position), and Overview, Prompts, Settings (scoped bindings and what they resolve to), Test, and History (diff, restore, audit) tabs. Product tabs are `<ng-template sailStudioTab="id" label="Label" let-agent>`; one with a core tab's id replaces it. A control shows only when the `agents` feature lists its action and the caller holds the `AGENT_STUDIO` grant at `agent:<name>` (`agent_type:<type>` for create); hiding is never the authorization. `hasUnsavedChanges()` serves a `canDeactivate` guard. |
| `sail-studio-page` Guardrails tab | Shown when the `features` manifest lists `guardrails`: inherited layers read-only, the agent's own rules as an editable JSON array saved against `expected_agent_revision`, and its safety events paged by `before`. Edit needs the feature's `EDIT` action. The rail captions Scout's fixed `AgentReadiness` values (`AGENT_READINESS_CAPTIONS`). |
| `sail-studio-page` Governance tab | Shown when the `features` manifest lists `governance`: what a publish would refuse, the fields an enterprise source owns read-only with Scout's `enterprise_link` (from `governance.enterprise.fields`, in Charter's member names), and what Studio keeps as an editable JSON object saved behind the draft's revision. Edit needs the feature's `EDIT` action; Scout refuses a save of an enterprise field. |
| `sail-studio-page` Skills tab | Shown when the `features` manifest lists `skills` and the caller holds `AGENT_SKILL` `VIEW` at `tenant` (Scout v1.3.18). `<sail-skill-panel [agentType] [agentName] [release]>` lists the skills the agent type offers, marking one the release binds at another version; an open skill shows its versions newest first (procedure, tools, registration time, catalog origin, and each file's path, kind, size, SHA-256 and signature), the diff of two versions, and how many of the release's runs loaded it since publication. `<sail-skill-source [canImport] [canApprove] (imported)>` lists the skill sources with their last import, checks a server-read source for changes and imports it, and uploads a `.zip` package or one `SKILL.md` after a dry run (`IMPORT`). Where the product mounts import reviews, an import is held and a second person approves or rejects it (`APPROVE_IMPORT`). The History diff also lists the tool and skill versions two releases bind differently (`diffReleaseBindings`), and `sail-release-sections` takes a release's `[tools]` and `[skills]`. `AgentStudioService` calls Scout's `skills/*` routes: `typeSkills`, `skillVersions`, `skillDiff`, `skillLoads`, `skillSources`, `importSkills`, `importSkillSource`, `skillReviews`, `skillReview`, `decideSkillImport`. |
| `sail-assistant-activity` | The tenant's decision records from Scout's `decisions` feature (`GET /api/agent-studio/decisions`, `AGENT_AUDIT` `VIEW`), newest first and paged by `next_before`: when, action, resource, outcome caption, who, app, and whom it acted for, named by the product's Scout `Labeler` (kind and id, or the client ref, without one). `[category]` and `[outcome]` filter. |
| `sail-turn-thread` | The signed-in person's turns from `GET {base}turns` (`ConversationService.turns`), newest first, paged by `next_before` and optionally narrowed to `[workRef]`: `turn_status` caption, settled cost in minor units with its exponent, agent and release version. Each `task_kind` renders its result through `<ng-template sailTurnResult="kind" let-turn>` (`"*"` for any other kind; `let-turn` is a `ConversationTurn`); a failed turn without error text shows `[failedText]`; the first page reloads every `[pollMs]` while a turn is nonterminal. |
| `sail-approval-inbox` / `ApprovalService` | The signed-in person's pending approvals (`GET /api/approval/pending`) and MCP confirmations (`GET /api/approval/confirmations`) grouped as waiting, submitted, needing reconciliation and recent; each list loads independently and a `404` leaves it empty. Approvals are approved, rejected, or edited (`POST /api/approval/resolve`); confirmations are confirmed, declined, withdrawn, or reconciled as executed or failed through `/api/approval/confirmation/*`, each control shown only when Scout says the person may. Approving and withdrawing ask once more; reconciling requires a note of up to 500 characters. `[open]` selects an item by key or confirmation id (an emailed link); `[summary]` names a confirmation in the list and heading (default its tool); `[historyDays]` (30) and `[limit]` (200) bound the closed ones listed by creation time and count; `[include]` keeps only the pending approvals it returns true for (default every one). People, workspaces and apps show their Scout `Labeler` captions. A tool's preview renders through `<ng-template sailApprovalPreview="tool" let-c>` (`"*"` for any other tool), otherwise as JSON. A request whose route is `authenticated_only` is decided here like any other and labelled as having no decision links. A `404` or `409` reloads the list; `(decided)` and `(confirmationChanged)` emit the result. `(selectedChange)` emits the approval a person picks from the list, not the one selected on load or by `[open]`. With `[turnAgent]` mapping a request to its agent, which Scout's approval does not carry, a person holding `AGENT_OPERATION` `OPERATE` at `agent:<name>` sees the run's status and a Take over action while the run is not ended, cancelling, or operated: it holds the turn in checkpoint mode, takes it over, shows the new state, and emits the turn on `(takenOver)` for the product's operator view. A refused takeover (an open call outcome or an earlier live turn) leaves the turn held, and it may be retried. |
| `studioErrorMessage(err)` | One message for a failed Studio call: the conflict cause, the field errors, or the detail. |
| `studioConflictCause(err)` | `'revision'` (reload the draft), `'sealed'` (a layer sits under a sealed one) or `'other'` for a `409`. |
| `studioFieldErrors(err)` / `retryAfterSeconds(err)` | Field errors of a `400`; `Retry-After` of a `429`/`503`. |
| `sail-prompt-language-editor` | One language's prompt sections. Emits the whole language on every edit — a save must send every layer back, because an editable layer missing from the request ends its binding. Emits `resetRequested` with the scope, section, and language to reset. |
| `sail-prompt-section-editor` | One section's layers in server order. Read-only layers render as text; editable ones edit `instruction`, `output`, `merge_mode`, `sealed`. A sealed layer locks every layer below it. Effective text is shown as received, never merged client-side; after a save, replace the whole draft with the response. |
| `sail-release-sections` | Frozen sections of a release with the layer (`source`) that decided each. |
| `sail-turn-event-list` | Renders typed turn events in frame order; proposal, result, effect, and approval of one call meet by `call_id`. Effect status `unknown` is its own state. Unknown kinds are ignored; `extension` events render only through `[extensionTemplate]`. |
| `TurnStream` | Per-turn stream state: `accept(frame)` accepts Scout's zero-based frames and drops frames already rendered, `cursor()` is the next sequence wanted for inclusive replay (an `Int64`, stepped exactly), a suspension frame (`approval_pending`, even when marked final) sets `awaiting_approval` without advancing the cursor so the resumed frame at the same sequence is accepted, `markReplayExpired()` + `acceptStoredResult(frame)` handle an expired replay window, `markCancelRequested()` holds `cancelling` until the final frame. |
| `sail-turn-stream-view` | `TurnStream` + event list + status + cancel button (`cancelRequested`). |
| `sail-decision-timeline` | Read-only decision chain of one request, grouped by category. |
| `ConversationService` | Transport for Scout's conversation bridge: `submit`, `stream(requestId, turnStream)`, `cancel`, `turns(workRef, before, limit)`, and `agents(agentType)` — the `ConversationAgent`s (`agent_name`, `display_name`, `is_default`, `release`) of that type the person may address, default first, whose `agent_name` goes on a turn request. Mount point injected through `CONVERSATION_BASE_PATH`; the service is a root singleton, so provide the token at bootstrap, or both together on a component. |
| `SseParser` | Incremental `text/event-stream` parser: `push(chunk)` returns whole events out of chunks that split anywhere, including between the CR and LF of a CRLF; `finish()` flushes what the closing body left pending. |

`DecisionRecord` is Scout's `api.DecisionRecord` (outcome `A`, `D`, or `P`, captioned from `audit_decision_outcome`); the timeline takes the records of one request, the activity table pages the tenant's. Style the `.prompt-*`, `.release-*`, `.turn-*`, `.decision-*`, `.studio__*`, `.skill-panel__*`, `.skill-source__*`, `.release-bindings`, and `.approval-inbox__*` class hooks. Scout's short codes render through `sailCaption`, a pipe over the backend's constant captions.

### Conversation transport (v1.1.22)

Scout `v0.7.1` fixed the wire contract, so the transport is no longer app-specific.
`ConversationService` speaks it and feeds a `TurnStream`; the app supplies the mount
point, the turn `input` payload, and its own renderers.

```ts
providers: [{ provide: CONVERSATION_BASE_PATH, useValue: '/api/wingmate/' }]
```

```ts
const stream = new TurnStream(requestId);
this.conversation.submit({ request_id: requestId, conversation_id: conversationId, agent_type: 'wingmate', input })
  .pipe(switchMap(() => this.conversation.stream(requestId, stream)), takeUntilDestroyed())
  .subscribe({ error: (err) => this.onStreamError(err) });
```

| Method | Wire |
|---|---|
| `submit(request)` | `POST {base}turn` → `202 {request_id}`. Goes through `HttpClient`, so the interceptors apply. |
| `stream(requestId, turnStream)` | `GET {base}turn/stream?request_id=&cursor=` as SSE. Reads from `turnStream.cursor()`, feeds every `event: turn` frame in, and emits the ones the stream accepted. Completes when the server closes the delivery; unsubscribing aborts the request. |
| `cancel(requestId, reason?)` | `POST {base}turn/cancel` → `202`. Cancel is a request — call `turnStream.markCancelRequested()` and wait for the final frame. |

Notes that decide whether an adoption is correct:

- **The stream carries its own bearer.** `EventSource` cannot send an `Authorization`
  header, so this is a `fetch` body reader. It reads the same `jwt` key the interceptor
  reads and, on a `401`, rotates once through `BaseAuthService.refreshSession()` — the
  shared, de-duplicated rotation — then retries. The interceptor's auth-loop circuit
  breaker does **not** cover the stream.
- **Reconnect is the same call.** `stream()` re-read from `stream.cursor()` resumes
  exactly where the last accepted frame left off. A suspension frame
  (`approval_pending`) does not advance the cursor, so reconnecting after the approval is
  decided picks up the resumed frame at the same sequence.
- **`410` is an expired replay window under a still-running turn.** No stored result
  exists yet, which is why it is an error and not a frame. The service calls
  `markReplayExpired()` and errors with a `ConversationStreamFailure` carrying status
  `410`; calling `stream()` again later self-heals, because once the turn is terminal the
  backend answers the same expired cursor with the stored final frame — delivered as an
  ordinary `event: turn`, carrying the cursor it was asked with, so `accept()` takes it.
- **`event: error`** carries `ConversationStreamError` (`status`, `detail`, `request_id`) —
  a failure raised after the stream's `200` was committed. It surfaces as the same
  `ConversationStreamFailure`.
- Unknown `TurnEvent` kinds are dropped at the transport, and a frame missing
  `request_id`, `sequence` or `events` is ignored rather than fed in.

## Agency / reseller UI (v1.1.14)

sail v1.1.14 supplies composable, unstyled agency components over keel v1.2.41.
The app owns routes, route guards, brand copy, global CSS, and any columns that
refer to an app-specific managed entity.

`AgencyService` covers profile enrollment, invitation staging/acceptance,
delegation/revocation, per-client referral/wholesale selection, earnings, and
payout-profile selection. Its DTOs use the upstream names
`agency_client_invitation`, `agency_client_delegation`, and
`agency_client_rate`; there is no client-side rule-schedule model.
The enrollment method is `enroll()`; downstream `enrollReferral()` calls must
be renamed when adopting this release.

Compose an agency page from the pieces you need:

```html
<sail-agency-clients
  [extraColumns]="clientColumns"
  [showBillingModelControls]="true" />
<sail-agency-earnings-summary [earnings]="earnings()" [activeClients]="activeClients()" />
<sail-commission-ledger [entries]="earnings()?.entries ?? []" />
<sail-agency-payout-history [payouts]="earnings()?.payouts ?? []" />
<sail-agency-payout-profile />
```

`AgencyClientsComponent` renders status values through the shared
`StatusChipComponent` and backend constant catalogues. It accepts app-specific
columns rather than assuming the managed entity. Accepted clients begin in
referral mode; wholesale controls appear only when the profile permits them and
the app opts in with `showBillingModelControls`.

Load keel's v1.2.40 basis seed so status chips receive these canonical domains:

| Domain | Values |
|---|---|
| `agency_client_status` | `S` Staged, `I` Invited, `V` Client, `X` Cancelled |
| `agency_billing_model` | `R` Referral, `W` Wholesale |
| `agency_commission_status` | `H` Held, `P` Payable, `R` Reserved, `D` Paid, `O` Offset |
| `agency_payout_status` | `C` Created, `P` Processing, `D` Paid, `F` Failed, `R` Returned, `V` Reversed, `M` Manual review |

Do not substitute app-local domain names such as `billing_model` or
`commission_status`; a missing canonical domain deliberately renders the raw
code so configuration drift remains visible.

`AgencyAcceptComponent` keeps consent explicit and persists an invitation token
when the authenticated user still needs to create a business partner. Consumers
handle its navigation outputs and route back after business setup. Other 409
conflicts, such as an existing delegation or self-delegation, remain on the
invitation screen as errors instead of entering the business-setup flow. The
branch uses keel's stable RFC 7807 `code: "agency_no_partner"` (keel v1.2.41),
not error prose. Accepting needs `AGENCY_DELEGATION` / `SET_ROLE` on
`agency_client_delegation` (keel v1.2.138, seeded for `PARTNER_ADMIN`): the component offers
the accept button only with that grant, and otherwise, or after a 403, says an administrator
of the client must accept and offers business setup for a user who has no business yet.

The payout-profile component composes the existing provider-onboarding surface
and only allows a fully onboarded destination returned by keel. Mount it only
for an approved, non-suspended agency; keel intentionally rejects its GET for a
pending profile. The ledger and payout-history components show default empty
messages; pass `[emptyMessage]="''"` when a composed page should omit empty
regions entirely.

All accounting values are integer minor units rendered through the `sailMoney` pipe at the
exponent of keel's `currency` catalog (see [Money](#money)); earnings stay separated by
currency rather than being summed into a misleading total.

**Delegation roles (v1.1.27, keel v1.2.89).** `AgencyDelegation.roles` (always present) and
`AgencyClient.roles` carry `AgencyRoleGrant { role, expiresAt? }`; no `expiresAt` is
open-ended, and a delegation without roles grants no access.
`AgencyService.setDelegationRoles(roles, clientPartnerId?)` replaces the whole set — an
empty list removes access without revoking the delegation; omit the client to act for the
session partner. Only the delegated agency revokes a delegation:
`revokeDelegation(clientPartnerId)` needs `AGENCY` / `MANAGE_CLIENTS` (keel v1.2.138). Role codes and captions come from
the `agency_delegation_role` constant catalogue (`LabelService.options('agency_delegation_role')`);
do not hardcode them. keel answers 422 for an unknown, duplicate or blank role, more than 32
roles, or an expiry not in the future, and 403 without `AGENCY_DELEGATION` / `SET_ROLE`.

The agency URL defaults use `/api/v1/agency/*`. Apps mounting Keel elsewhere
must override the `RestURL.agency*URL` values with `configureRestUrls()`.

## Off-session SCA / 3DS confirmation (v1.0.x; refusals v1.1.24)

When an app charges a rider's **vaulted** card off-session (keel `payment.ChargeClient` / `StripeChargeClient`), the cardholder may have to complete a Strong Customer Authentication (3DS) challenge. keel reports two distinct outcomes on `ChargeResult`, and they need different client operations:

| `status` | What happened | Client operation |
|---|---|---|
| `requires_action` | The PaymentIntent carries a `next_action` to run. | Run it — `actionUrl` redirect, or `confirm(clientSecret)`. |
| `authentication_required` | The issuer refused the off-session confirmation. The intent is back at `requires_payment_method` with **no `next_action`**. | Re-confirm the same intent on-session with the refused method — `confirmWithMethod(clientSecret, paymentMethodId)`. |

sail stays provider-agnostic: it ships **no payment-provider SDK** and **no default confirmer**. It provides a port (`ScaConfirmer`), the `SCA_CONFIRMER` injection token, and `<sail-sca-confirm>`, which dispatches on the status:

- `authentication_required` → `SCA_CONFIRMER.confirmWithMethod`; else
- `actionUrl` present → redirect (provider-hosted challenge — no SDK needed); else
- inline `clientSecret` → `SCA_CONFIRMER.confirm`.

### Backend contract (app-owned)

Off-session charging is a worker/handler concern, so the **app** owns the charge endpoint. Have it call keel's `ChargeClient.Charge` and return the normalized result as camelCase JSON matching sail's `ChargeResult`:

```jsonc
// POST /api/<app>/charge  →  200
{ "status": "requires_action", "clientSecret": "pi_..._secret_...", "actionUrl": "" }
// or { "status": "authentication_required", "clientSecret": "pi_..._secret_...", "paymentMethodId": "pm_..." }
// or { "status": "succeeded", "providerChargeId": "pi_..." }
// or { "status": "failed", "error": "card_declined" }
```

> `ChargeRequest.Metadata` (keel v1.0.4) carries `ride_id` / `user_id` / `tip_amount` through to the settled charge's `PaymentEvent.Metadata`, so the webhook can correlate and split the fare — set it on the backend, not the client.

### Frontend adoption (downstream projects)

**1. Implement the provider confirmer** (Stripe shown; lives in the app, behind an *optional* `@stripe/stripe-js` peer dep — non-Stripe apps skip it):

```typescript
import { Injectable } from '@angular/core';
import { loadStripe } from '@stripe/stripe-js';
import { ScaConfirmer, ScaResult } from '@nauticana/sail';

@Injectable({ providedIn: 'root' })
export class StripeScaConfirmer implements ScaConfirmer {
  async confirm(clientSecret: string): Promise<ScaResult> {
    const stripe = await loadStripe(/* publishable key from backend cache */);
    if (!stripe) return { outcome: 'failed', error: 'Stripe.js failed to load' };
    const { error } = await stripe.handleNextAction({ clientSecret });
    return error ? { outcome: 'failed', error: error.message } : { outcome: 'succeeded' };
  }

  async confirmWithMethod(clientSecret: string, paymentMethodId: string): Promise<ScaResult> {
    const stripe = await loadStripe(/* publishable key from backend cache */);
    if (!stripe) return { outcome: 'failed', error: 'Stripe.js failed to load' };
    const { error } = await stripe.confirmCardPayment(clientSecret, { payment_method: paymentMethodId });
    return error ? { outcome: 'failed', error: error.message } : { outcome: 'succeeded' };
  }
}
```

**2. Register it at composition time** (`app.config.ts` / `main.ts`):

```typescript
import { SCA_CONFIRMER } from '@nauticana/sail';

providers: [
  { provide: SCA_CONFIRMER, useExisting: StripeScaConfirmer },
]
```

**3. Drop the component into the post-charge flow** — bind the charge response and react to the outcome:

```html
<sail-sca-confirm
    [result]="charge()"
    (confirmed)="onPaid()"
    (failed)="onScaFailed($event)">
</sail-sca-confirm>
```

`<sail-sca-confirm>` renders nothing for `succeeded`, the decline message for `failed`, and a confirm button for both action states. The publishable key is backend-authoritative — read it from the auth/app-data cache, never hardcode a fallback.

## Consent capture

`ConsentGateComponent` is a reusable signup-consent primitive that mirrors keel's `user.SignupConsent` structure. It always renders two required checkboxes (`privacy_policy`, `cross_border`) and lets you declare any number of optional consents.

```typescript
import { ConsentGateComponent, ConsentOption, ConsentState, ConsentType } from '@nauticana/sail';

@Component({
  imports: [ConsentGateComponent],
  template: `
    <sail-consent-gate
        [policyVersion]="'v1'"
        [policyLanguage]="'en'"
        [optionalConsents]="extras"
        (consentStateChange)="onConsent($event)">
    </sail-consent-gate>
  `,
})
export class SignupPage {
  readonly extras: ConsentOption[] = [
    { id: ConsentType.VIDEO_OPT_IN, label: 'Record my trips on video', hint: 'Optional; change in settings later.' },
    { id: ConsentType.MARKETING,    label: 'Email me product updates' },
  ];

  onConsent(state: ConsentState) {
    // state.consents is Record<string, boolean>, state.valid is false until
    // both required checkboxes are ticked.
  }
}
```

The component relies on `config.privacyPolicyUrl`, `config.defaultPolicyVersion`, and `config.defaultPolicyLanguage` as fallbacks when the inputs are omitted.

## Phone / email OTP login

keel issues an opaque server-side `otpToken` from `sendOtp()` (32 random bytes, base64-URL, bound to the user_id in cache for ~5 min). Echo it back verbatim to `verifyOtp()` / `resendOtp()`. The login fall-through still returns 200 with a token on unknown contacts (no SMS dispatched), so the response shape never leaks which numbers are registered.

`BaseAuthService` provides `sendOtp()`, `resendOtp()`, and `verifyOtp()`. Pair them with the presentational `OtpInputComponent` for a complete OTP screen:

```typescript
// src/page/otp_confirm.ts
import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { BaseAuthService, OtpInputComponent } from '@nauticana/sail';

@Component({
  imports: [OtpInputComponent],
  template: `
    <sail-otp-input
        [contact]="contact()"
        [length]="6"
        (codeComplete)="onVerify($event)"
        (resend)="onResend()">
    </sail-otp-input>
    @if (error()) { <div class="auth-error">{{ error() }}</div> }
  `,
})
export class OtpConfirmPage {
  private auth = inject(BaseAuthService);
  private router = inject(Router);
  readonly contact = signal('+1 (416) 555-1234');
  readonly otpToken = signal('');
  readonly error = signal('');

  onVerify(code: string) {
    this.auth.verifyOtp({ otpToken: this.otpToken(), code }).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (err) => this.error.set(err.error?.message ?? 'Invalid code.'),
    });
  }

  onResend() {
    this.auth.resendOtp(this.otpToken()).subscribe();
  }
}
```

Override `verifyOtp()` in your own `AuthService extends BaseAuthService` when you need role routing.

| Endpoint | Service method |
|----------|---------------|
| `POST /public/otp/send` | `sendOtp(req)` — returns `{ otpToken }` |
| `POST /public/otp/resend` | `resendOtp(otpToken)` — the purpose is the one bound at send |
| `POST /public/otp/verify` | `verifyOtp({ otpToken, code })` — auto-completes login on success; `isNewUser` is true when the verify created the account |

A register send for an unknown contact creates no account (keel v1.2.132): the signup is held behind the `otpToken` and the account exists after `verifyOtp` answers `isNewUser: true`, so read user data after verify, not after send.

### Human verification (v1.1.50)

keel refuses a register send (`/public/otp/send` with `purpose: 'register'` and `/public/register`) without a valid `challengeToken` when its `human_verifier_mode` names a provider. keel holds only the provider's secret; the site key is public and is not served by any endpoint, so the host app reads both from its own environment:

```typescript
{ humanVerifier: { provider: 'turnstile', siteKey: environment.turnstileSiteKey } }  // 'turnstile' | 'hcaptcha' | 'recaptcha' | 'recaptcha_v3'
```

`<sail-human-challenge (token)>` loads the provider script through `loadScript()`, renders the widget into its unstyled container and emits the token; it emits `''` when the widget expires or fails, emits `(failed)` when the provider script cannot load or has not loaded within `[tokenTimeoutMs]` (default 15000), and renders nothing without a site key. `fetchToken()` resolves the token to send, retrying a failed load and rejecting when the provider still cannot load, is overdue or, with rxjs `TimeoutError`, does not answer within `[tokenTimeoutMs]`; `awaitsToken()` is true while a widget still has to be passed and false after a failed or overdue load so the user can submit, and true again if an overdue widget arrives. `RegisterComponent` mounts it, keeps Create Account disabled while `awaitsToken()` and no token has arrived, and fetches the token at submit. An OTP register form does the same: send the token as `OtpRequest.challengeToken`, and because a provider token is accepted once, call `reset()` on the component after any refused send (403 missing or failed check, 429 send caps, 503 verifier down) before the user retries.

`recaptcha_v3` renders no widget: `fetchToken()` executes a fresh token for `humanVerifier.action` (default `signup`, the value keel's `human_verifier_action` expects), which lives two minutes and is accepted once, so call it at submit. Google shows its badge; a host that hides it must show Google's reCAPTCHA notice instead.

## Social login

`SocialLoginComponent` renders Google / Apple buttons using each provider's official SDK. It loads the SDKs dynamically via `loadScript()` — nothing is bundled into your app.

```html
<sail-social-login
    [providers]="['google', 'apple']"
    [consent]="consentState"
    (loginSuccess)="onSuccess($event)"
    (loginError)="onError($event)">
</sail-social-login>
```

Config required in `SAIL_GUI_CONFIG`:

```typescript
{
  googleClientId: 'xxxxx.apps.googleusercontent.com',
  appleServiceId: 'com.example.app.web',
  appleRedirectUri: 'https://example.com/login',  // must match Apple Services ID
}
```

Under the hood, the component calls `BaseAuthService.loginSocial(provider, idToken, consent)` → `POST /public/login/social` and emits `loginSuccess: LoginResponseSocial`. Apple sends the user's name only on the first authorization and never in the ID token, so that sign-in carries it as `socialName: {firstName?, lastName?}` for the app to pre-fill its profile. The session is completed automatically (token stored, app data loaded, routes initialized).

For backward compatibility, the older OAuth-code flow `BaseAuthService.loginWithGoogle(code)` (hits `/public/login/google`) is still supported; prefer `loginSocial` for new code.

## Tenant single sign-on (v1.1.31)

Requires keel v1.2.100 with `SSOHandler` mounted. An organization signs its users in through its own OpenID Connect or SAML identity provider; keel owns the protocol and every security decision.

Opt in and add the return route:

```typescript
{
  ssoLogin: true,   // <sail-login> shows "Continue with your organization"
  publicRoutes: [
    { path: 'login/sso', loadComponent: () => import('@nauticana/sail').then(m => m.SsoReturnComponent) },
  ],
}
```

Set `passwordLogin: false` as well when users sign in only through their identity provider: `<sail-login>` then hides the password form and the forgotten-password link, and `<sail-my-account>` the change-password link.

Pair it with keel's `SSOHandler.PublicBaseURL` (the API origin) and `SSOHandler.FrontendReturnURL` (`https://<app>/login/sso`).

- `<sail-sso-login>` navigates the browser to `RestURL.ssoStartURL` (`/public/sso/start?email=…`) on the API host. It is a top-level navigation, never XHR, because keel binds the sign-in to an HttpOnly cookie there.
- `<sail-sso-return>` handles keel's answer. A `code` is removed from the address bar and exchanged once through `exchangeHandoff()`; the user lands on the dashboard. An `error` shows its message and links to `/login/local`. A test outcome (`test=passed`, or `test=failed&error=`) is shown with a link to the identity provider screen found in the menu metadata.
- `SSO_ERROR_MESSAGES` holds the wording of every keel error code; an unknown code reads as `server_error`. Override entries through `SailGuiConfig.ssoErrorMessages`.

Administration uses the generic screens for `partner_identity_provider` and the SCIM tables. The `configure` dialog filters fields by protocol and OIDC client authentication, masks the client secret, uses metadata captions for code lists, and links the SAML service-provider metadata. `test` redirects through keel; generated provisioning tokens appear once in the reveal dialog.

## Dashboard components

Horizontal building blocks for an entitlement-aware dashboard. All are presentational (signals in, events out) and ship no CSS — the app styles the documented class hooks and supplies the metric data, chart, and action logic.

- **`DashboardShellComponent`** (`sail-dashboard-shell`) — responsive card-grid layout. `[heading]` + a `[dashboardActions]` projection slot for the header; project cards into the default slot. Styles: `.dashboard-shell` / `.dashboard-header` / `.dashboard-grid`.
- **`DataCardComponent`** (`sail-data-card`) — card chrome for one visualization with `[state]` ∈ `loading | ready | empty | error | locked | no-source`. The chart is supplied as an `<ng-template>` and instantiated **only** in `ready`, so during loading/error/locked/no-source it never exists (no hidden canvas). `description` (required) is the screen-reader text alternative; `[tableHeaders]`/`[tableRows]` render a visually-hidden (`.sr-only`) data table. Emits `upgrade`, `connect`, and `retry`. `[connectLabel]="''"` renders the `no-source` state without a button — a source whose collector does not exist yet has nothing to connect.
- **`LockedOverlayComponent`** (`sail-locked-overlay`) — entitlement gate. Wraps protected content given as an `<ng-template>`; when `[locked]` the template is never instantiated, so **no data exists behind the gate** (DOM, canvas, or network) — the strict free-tier rule. Emits `upgrade`.
- **`NoSourceOverlayComponent`** (`sail-no-source-overlay`) — source-readiness gate. Takes `[sourceName]` and emits `connect`; while `[unavailable]`, its protected `<ng-template>` is never instantiated. Use this for included features whose provider is not connected or whose collector is unavailable—never show an upgrade prompt for this state. Set `[ctaLabel]="''"` when there is nothing to connect, and no button renders.
- **`StatTileComponent`** (`sail-stat-tile`) — one number: `label`, `value`, optional `target`, `progress` (0..1, a `role="progressbar"`), `delta` with `deltaGood` (`true | false | null`, the `.good` / `.bad` hook) and `trend` (`number[]`, a decorative sparkline, hidden under two points). Values are preformatted strings; the tile does no formatting. Styles: `.stat-tile` / `-label` / `-value` / `-target` / `-delta` / `-progress` / `-progress-fill` / `-trend`.
- **`ActionCenterComponent`** (`sail-action-center`) — prioritized next-best-action list from `[actions]: ActionItem[]` (sorted by `priority`, done items show a check). Emits `act`.
- **`EntitySelectorComponent`** (`sail-entity-selector`) — scope dropdown over `[entities]: EntityOption[]`; resolves `[selected]` or the first active entity and emits `selectionChange`.
- **`VerificationFlowComponent`** (`sail-verification-flow`) — self-service request → enter-code → verified UI (a 2FA sibling), backend-agnostic: emits `requestVerification` / `confirmCode`, driven by `[step]` + `[errorMessage]` the host feeds back. `[resendAfterSeconds]` holds `Resend code` for a cooldown and `[codeExpiresInSeconds]` blocks `Confirm` once the issued code expires; both default to `0`, which keeps the button always enabled and shows no expiry. Both countdowns restart when the component emits `requestVerification`. `[disabled]` blocks all actions while the host is processing one. `[errorMessage]` also renders in the `idle` step, so a failed send is reported where it happened.

```html
<sail-data-card heading="Trends" [state]="state()" description="Weekly visibility trend" (upgrade)="goUpgrade()">
  <ng-template><canvas baseChart [data]="chartData()" [type]="'line'"></canvas></ng-template>
</sail-data-card>
```

Models: `DataCardState`, `ActionItem`, `EntityOption`, `VerificationStep`.

Analytics clients that need this distinction can call the protected
`analyticWithStatus<T>()` on `BaseRestService`. It returns
`{ rows, source: { status, id } }`, populated from `X-Data-Source-Status` and
`X-Data-Source`; the existing `analytic<T>()` remains `Observable<T[]>`.

`sourceState(result, sourceName, connectLabel?)` maps an analytic result to
`{ state, message, cta }` for `[state]`, `[noSourceMessage]`, and `[connectLabel]`.
`NOT_CONNECTED` offers Connect; `NOT_COLLECTED` explains that collection is not
live and leaves the CTA empty; `READY` or no header yields `ready` / `empty` from
the rows. The caller supplies the source name and handles
the click route.

When the app and its API are on different origins the browser hides both headers
unless the backend sends
`Access-Control-Expose-Headers: X-Data-Source-Status, X-Data-Source`; without it
`source.status` is `null` and a missing source is indistinguishable from an
empty result.

## Domain verification (v1.1.22; DNS and HTTP file v1.1.31)

`DomainVerificationComponent` (`sail-domain-verification`) proves ownership of a
domain: the domain field, an email code (`EC`) with its resend cooldown and expiry, a
DNS TXT record (`DT`) or an HTTP file (`HF`) with copy buttons, and the errors. Every app that verifies a domain renders
the same thing, so only the endpoints stay downstream.

The endpoints reach it through the `DOMAIN_VERIFIER` port — sail ships no
implementation and knows none of the paths:

```ts
export interface DomainVerifier {
  requestVerification(domain: string): Observable<unknown>;            // EC: send the code
  challenge?(domain: string, method: 'DT' | 'HF'): Observable<DomainChallenge>;
  confirm(domain: string, code: string, method?: DomainVerificationMethod): Observable<unknown>;
}
```

`challenge` posts keel's `partner_domain` `challenge` action (`{domainUrl, method}`) and
emits its `challenge`; `confirm` then posts `{domainUrl, method}` with an empty code.

```ts
// app config — any service with those two methods satisfies the port
providers: [{ provide: DOMAIN_VERIFIER, useExisting: RegistrationService }]
```

```html
<sail-domain-verification
  [domain]="domainUrl()"
  [resendAfterSeconds]="60"
  [codeExpiresInSeconds]="900"
  (domainChange)="form.controls.domainUrl.setValue($event)"
  (verified)="domainVerified.set(true)" />
```

| Input / output | Meaning |
|---|---|
| `[domain]` | Initial value; the component keeps its own editable copy. |
| `[label]` | Field label, default `Domain`. |
| `[resendAfterSeconds]` | Resend cooldown, default `60`. |
| `[codeExpiresInSeconds]` | Code lifetime; `0` (default) shows no expiry. Pass the backend's TTL when it publishes one. |
| `[methods]` | Methods offered, default `['EC']`; the first is preselected. `DT` and `HF` appear only when the verifier implements `challenge`. Captions come from keel's `domain_verification_method` catalog. |
| `(domainChange)` | Every edit, so the host form stays in sync. |
| `(verified)` | Fires once with the proven domain. |

Editing the domain returns the flow to `idle`: a code is bound to the domain it was
issued for. The component is unstyled — style `.domain-verification`,
`.domain-verification-field`, `.domain-verification-verified`,
`.domain-verification-method`, `.domain-verification-value` and the
`.verification-*` hooks of the step UI it composes.

## Notification inbox (v1.1.23)

`NotificationInboxService` is the stateful client for keel's `InboxHandler` (keel
**v1.2.71+**). `NotificationCenterComponent` (`sail-notification-center`) renders it;
the app handles what each message means through `(selected)`.

The default routes match keel. Override the three `notifications*URL` values through
`configureRestUrls` only when the handler is mounted elsewhere.

```ts
const inbox = inject(NotificationInboxService);
inbox.load().subscribe();          // newest page, replaces the cache
inbox.loadMore().subscribe();      // the page older than the last cached message
inbox.markRead(id).subscribe();
inbox.markAllRead().subscribe();
inbox.reset();                     // on logout — the cache is per-session
```

```ts
readonly unread = inject(NotificationInboxService).unreadCount;   // Signal<number>
```

| Member | Meaning |
|---|---|
| `messages` | `Signal<InboxMessage[]>`, newest first. |
| `unreadCount` | `Signal<number>` across the whole inbox, not just the loaded page. |
| `hasMore` | `Signal<boolean>` — the last page came back full, so older messages may exist. |
| `load(limit)` / `loadMore(limit)` | Default 20; keel caps a page at 100 and the client clamps to match. |

Message ids are server-side `BIGINT`s serialized as strings. Both mark-read routes
return `204`, so the service updates its cache locally. After the first successful `load()`, each
`{op: "notification"}` frame from keel's `realtime.UserDispatcher` (v1.2.79+) on a
connected `RealtimeService` re-fetches the newest page into the cache. Call `reset()`
on logout.

```html
<sail-notification-center
  heading="Notifications"
  [pageSize]="20"
  (selected)="open($event)" />
```

| Input / output | Meaning |
|---|---|
| `[pageSize]` | Messages per request, default 20. |
| `[heading]` | Rendered as an `<h2>` with the unread count; empty (default) when the page has its own heading. |
| `[emptyMessage]`, `[markAllLabel]`, `[markReadLabel]`, `[loadMoreLabel]` | Configurable labels. |
| `[dateFormat]` | Angular `DatePipe` format for each timestamp, default `short`. |
| `[selectable]` | `false` renders messages as static text, default `true`. |
| `[markReadOnSelect]` | Selecting an unread message also marks it read, default `true`. |
| `(selected)` | The chosen `InboxMessage` — route on its `type` / `data` yourself. |

Ships no CSS — style
`.notification-center`, `.notification-center__{head,title,unread,error,loading,empty,list,more}`,
`.notification-item`, `.notification-item--unread` and
`.notification-item__{select,static,title,body,time,read}`.

## Partner documents (v1.1.26)

`PartnerDocumentService` covers generic `partner_document` reads plus keel's
`handler.DocumentHandler` (keel **v1.2.79+**): `list(subject?, status?)`, `pending(subject?)`,
`upload(file, request)` (progress events), `previewUrl(id)` and `review(id, approve,
notes)`. A document is about one subject (keel v1.3.3): a member (`userId`), an
application record (`subjectKey`, an opaque key of at most 200 characters) or,
with neither, the partner itself. `DocumentSubject` narrows a list to a member or a
record; an empty subject lists every subject. `DocumentUploadRequest` takes the
subject and a BCP 47 `language` (at most 8 characters). `list`, `pending` and `upload`
fail before any request when the subject names both a member and a record, and keel answers 400
`document_invalid_upload` for a key or language over its length. `PartnerDocument`
carries `SubjectKey` and `Language`, null when absent. The defaults assume the handler is mounted at
`/api/v1/partner_document/{upload,preview,review}`; override the three
`partnerDocument*URL` values otherwise. Authorization stays in keel's hooks.
Angular's default fetch backend reports no upload progress, so the upload bar stays
indeterminate; `provideHttpClient(withXhr(), ...)` makes it show percent.

```html
<sail-document-upload documentType="driver_license" [maxBytes]="10485760" language="en-GB"
    [canUpload]="attested()" (uploaded)="onUploaded($event)" (failed)="onFailed($event)">
  <!-- app-specific attestations -->
</sail-document-upload>
```

Images preview inline, PDFs open in a new tab. An image the browser cannot display is
dropped with `[unreadableLabel]`. `(failed)` hands over the raw error;
branch on `errorCode(err)` for keel's `document_*` codes. Status captions come from
the `partner_document_status` domain through `LabelService`.

`<sail-partner-documents>` shows the latest version per subject and type, narrowed by
`[documentTypes]` and by `[userId]` or `[subjectKey]`, and offers replacement uploads
for rejected or expiring documents unless `[allowReupload]="false"`; a replacement
keeps the row's subject and language.
`<sail-document-review-queue>` lists pending rows with an inline preview and
approve/reject controls; `[userId]` or `[subjectKey]` and `[documentTypes]` narrow it, and `(reviewed)`
emits `{ id, approved }` after each decision. Both rely on the
app's generic `partner_document` read grants and the handler authorization hooks.

## Approval policy

`<sail-approval-policy [reviewKinds]="kinds" [platform]="false" (changed)="onChanged($event)">`
shows the session partner's separation-of-duties policy (keel `approval_policy`) for each
`ApprovalReviewKind` (`{ objectType, caption }`: an approval object type or a `document_type`
id). A slide toggle lets one person submit and decide; a holder of `APPROVAL_POLICY` `CHANGE`
changes it through keel's `ApprovalPolicyHandler`. Allowing one person waits for another
administrator when the owner has one: the kind then offers Confirm (keel refuses the
administrator who made the change) and Withdraw. A kind without a partner row follows the
platform's policy and shows off. With `[platform]="true"` it shows and changes the platform's
policy instead, gated by `APPROVAL_POLICY` `CHANGE_PLATFORM`; keel names the platform's
administrators through `approval.Service.Administrators`, or `PlatformPartnerID` and
`PlatformAdministratorRole`. `(changed)` emits keel's
`{ objectType, allowSinglePerson, inForce }`.

`ApprovalPolicyService` exposes `current(objectType)` (the partner's row), `open(objectTypes,
platform?)` (open rules by object type), `set(objectType, allowSinglePerson, platform?)` and
`confirm(objectType, platform?)`. The partner mode reads `approval_policy` through generic
REST, which keel's seed grants `PARTNER_ADMIN`. The routes default to `/api/v1/approval_policy/{set,confirm}` and
`/api/v1/approval_policy/{platform,set_platform,confirm_platform}` (`approvalPolicySetURL`,
`approvalPolicyConfirmURL`, `approvalPolicyPlatformURL`, `approvalPolicySetPlatformURL`,
`approvalPolicyConfirmPlatformURL`). Style `.approval-policy__*`.

## Partner staff

`<sail-partner-staff [roles]="roles">` lists the session partner's members with their
partner-scoped roles (keel `MembershipHandler`, `PARTNER_USER` `STAFF`). `roles` is the
`StaffRole[]` (`{ id, caption }`) the app offers; keel refuses a role that is not
partner-scoped. Each action shows only to holders of its `PARTNER_USER` action: grant a role
(`GRANT_ROLE`), revoke one (`REVOKE_ROLE`) and remove a member (`END`), both after
confirmation, and invite an email address with roles (`INVITE`). keel mails a verified
account a single-use link to the app's `StaffInvitation.AcceptURL`; that page mounts
`<sail-staff-invite-accept [token] [invitation] (joined)>` with the link's query parameters
for the signed-in account.

`PartnerStaffService` exposes `staff()`, `grantRole`, `revokeRole`, `end(userId, reason?)`,
`invite(email, roles)` and `acceptInvite(token, invitation)` at
`/api/v1/partner_user/{staff,grant_role,revoke_role,end,invite,accept_invite}`
(`partnerStaffURL`, `partnerGrantRoleURL`, `partnerRevokeRoleURL`, `partnerEndMembershipURL`,
`partnerInviteURL`, `partnerAcceptInviteURL`). Style `.partner-staff__*`.

## Direct upload

`SignedUploadService.upload(target, file)` PUTs a file to a keel `storage.SignedUpload`
(`{ url, headers, expiresAt }`, for example from `recording.Service.BeginAttach`, keel v1.3.19)
with `target.headers` unchanged, and emits `UploadProgress` (`{ loaded, total, done }`); the app
then calls its complete route. The URL is create-only and single-request: a failed upload
starts again from a new URL. Percent progress needs `provideHttpClient(withXhr(), ...)`.

## Audit log

`<sail-audit-log [pageSize]="25" [showPartner]="false">` pages keel's `table_change_log`
(keel v1.3.20) newest first through generic REST, which keel's seed grants `SECURITY_ADMIN`.
It filters by table, record key, `change_action`, actor id and, with `showPartner` for global
roles, partner id; keel's list filters by equality only. Changes expands a row to the columns
whose redacted value differs between before and after. Style `.audit-log__*`.

## Grouped review actions and diffs (v1.1.19)

`GroupedBulkActionComponent` (`sail-grouped-bulk-action`) groups eligible rows
with the consumer's `[groupBy]` function and renders an app-chosen bounded
`[sampleSize]` through a projected `<ng-template>`. The app supplies all domain
copy and an `[execute]` function returning `{ attempted, succeeded }`. When
`succeeded < attempted`, the component visibly renders the app's
`[partialSuccessMessage]`; it never reports a partial operation as complete.
The outcome message renders above the groups (`role="alert"`,
`.grouped-bulk-action__message--partial` / `--error`) and stays until the next
action, so it survives the row refresh that removes its group. Group headings
are `role="heading"` at `[headingLevel]` (default 3).

`BeforeAfterDiffComponent` (`sail-before-after-diff`) renders a
whitespace-preserving word-level LCS diff. `[maxTokens]` defaults to 2000; above
the cap it skips the quadratic comparison and shows the whole new value as an
addition. Additions and deletions are `<ins class="diff-add">` /
`<del class="diff-del">`, unchanged text `<span class="diff-same">`. The pure `wordDiff()` helper is also exported for custom layouts.

## Provider connections (v1.1.9)

`ConnectionPanel` is the drop-in UI for keel's `oauth/connect` layer — connect a
partner to external providers (Google, GBP, Meta, Shopify, or any API-key service),
then test / disconnect. Presentational and CSS-free; the app owns the provider
catalog and any routing via the outputs.

- **`OAuthConnectionPanelComponent`** (`sail-oauth-connection-panel`) — renders a card per
  `[providers]: OAuthProviderDescriptor[]` with connect / reconnect / disconnect, plus test for `authType: 'oauth'`
  (keel serves no test route for an API key).
  Providers with `fields` or a `connectNote` open an inline form/consent step first (API-key
  credentials, a Shopify `shop`, or a "you'll be redirected to…" note); a bare field-less OAuth
  provider redirects straight to consent. `[entityId]` scopes per-business connections and
  reloads on change (0 = tenant-wide). Emits `connected` / `disconnected`.
  Ships no CSS — style `.connections`, `.connection-card`, `.connection-card__{head,title,status,actions}`,
  `.connection-form`, `.connection-panel__error`, `.connection-panel__notice` (a live region, always
  rendered), `.connection-card__checked`, and `.status--{connected,error,pending}`. A passing Test
  says so in the notice; the tile shows when the connection was last checked.
- Each `OAuthProviderField` has a **`role`**: `credential` (sealed secret), `endpoint` (stored
  as `api_endpoint`), or `param` (OAuth authorize query param) — so field order is
  irrelevant. `icon` is a Material name or an image URL.
- **Connect flow (keel v1.2.101).** `startOAuth` sends the signed-in user to provider consent.
  keel's callback validates the response, parks it under a single-use ticket and redirects the
  browser to its `FrontendReturnURL` with `?connect=<provider>&ticket=<ticket>`. The panel on
  that page strips both parameters from the URL (hash preserved, so a reload never re-posts a
  spent ticket), posts the ticket with the user's bearer token to `/api/oauth/<provider>/complete`,
  then reloads and emits `connected` once the row is visible. A `connect` value that is not a
  configured provider is ignored. keel binds the connection to the user who started the flow
  (RFC 6749 §10.12): a 403 ("started by another user") and a 400 (expired or already used
  ticket) show distinct messages asking the user to start again. **The page at
  `FrontendReturnURL` must require sign-in before the panel runs.**
- **`OAuthConnectionService`** — `startOAuth(provider, extra)` → consent URL,
  `completeOAuth(provider, ticket)` → `{status, provider}`, `testConnection`,
  `list(entityId)` (generic `partner_credential` REST), `disconnect(provider, entityId)`
  (POSTs `/api/oauth/disconnect`, so keel announces the change), and
  `saveApiKey` (POSTs the sealed `/api/oauth/apikey`).

```html
<sail-oauth-connection-panel [providers]="providers" [entityId]="businessId()"
  (connected)="reload()" (disconnected)="reload()"></sail-oauth-connection-panel>
```

The app supplies the descriptor list (which providers, icons, copy, api-key fields);
keel owns the flow and sealed storage. Models: `OAuthProviderDescriptor`,
`PartnerCredential`, `OAuthConnectionView`, `OAuthConnectionStatus`.

## Adding a new domain table

When your project owns a table that isn't part of basis (e.g. `favorite_location`, `support_ticket`, `vehicle`), follow the pattern below so the row plays nicely with keel's generic CRUD endpoints and the sail `<table-edit>` / `<table-list>` components.

### 1. Backend: register the route

Add a `rest_api_header` seed row so keel mounts the CRUD endpoints at boot:

```sql
INSERT INTO rest_api_header (id, master_table)
VALUES ('favorite_location', 'favorite_location');
```

This exposes `GET/POST /api/v1/favorite_location/list,get,post,delete`. The binary reads `rest_api_header` once at startup, so restart `httpsrv` after seeding.

### 2. Frontend: model class extends `SiudAction`

Every row submitted through keel's bulk-POST endpoint is dispatched by an `op_code` field — `I` insert, `U` update, `D` delete, `R` recurse-children, `S` select-only (no-op). Rows without `op_code` are **silently skipped**: the handler still returns 201, but no SQL runs. The way to stay safe is to extend `SiudAction` (which carries `op_code: OpCodeValue` defaulted to `'S'`) rather than declaring a plain interface.

```ts
import { SiudAction } from '@nauticana/sail';

export class FavoriteLocation extends SiudAction {
  Id?: number;
  UserId?: number;
  Label?: string;
  Address?: string;
  Lat?: number;
  Lng?: number;
  SortOrder?: number;
}
```

Field names are **PascalCase** — keel marshals SQL columns to `column.pascal_name` (i.e. `user_id` → `UserId`) for the wire format, and the `<table-edit>` component generator follows the same convention. Snake_case fields will round-trip in some paths but break others (e.g. `<table-edit>` form binding); pick PascalCase up front.

### 3. Frontend: flip op_code before save

When the row leaves the UI, set `op_code` to the operation you actually want:

```ts
import { OpCode } from '@nauticana/sail';
import { BackendService } from 'service/rest_service';
import { FavoriteLocation } from 'model/tripdb';

const backend = inject(BackendService);

const row = new FavoriteLocation();
row.op_code = existing?.Id ? OpCode.Update : OpCode.Insert;
row.Id = existing?.Id;
row.Label = 'Home';
row.Address = '...';

backend.post<FavoriteLocation>('v1/favorite_location', [row]).subscribe();
```

The `<table-edit>` and `<table-list>` components handle this automatically — they tag fetched rows `'S'`, flip to `'U'` on dirty-edit, `'I'` for new rows, and `'D'` when the user deletes. You only need to set `op_code` manually when bypassing those components (custom save flows, bulk imports, etc.).

### 4. Backend permissions

Grant `TABLE SELECT/INSERT/UPDATE/DELETE` to the relevant roles in `authorization_role_permission`. For owner-scoped tables (rows have a `user_id` FK to `user_account`), keel auto-detects `UserSpecific` from the FK + column-name combination and pins the session's user id on insert + filters list/get to the owner automatically — no extra wiring needed.

```sql
INSERT INTO authorization_role_permission (role_id, authorization_object_id, action, low_limit) VALUES
  ('RIDER', 'TABLE', 'INSERT', 'favorite_location'),
  ('RIDER', 'TABLE', 'UPDATE', 'favorite_location'),
  ('RIDER', 'TABLE', 'DELETE', 'favorite_location');
-- SELECT is granted via the wildcard ('RIDER', 'TABLE', 'SELECT', '*') if you have one.
```

### Footguns

- **Plain interfaces instead of `extends SiudAction`** — `op_code` field never exists, every row in a bulk POST is silently skipped, handler returns 201, table stays empty. Symptom: "saving says success but the list comes back empty."
- **Snake_case fields** — keel marshals PascalCase, so a snake_case `address` field on the wire serializes as `Address` from keel but your client TS expects `address`. Mixed payloads break in subtle ways (read paths show data, write paths look like no-ops).
- **Forgetting to restart httpsrv after seeding `rest_api_header`** — the route table is built once at startup. New rows = 404 until restart.

## Tuning edit-form fields (column_display_attribute)

The generic edit form renders each column from keel's metadata. By default:

- **Textarea vs input** follows the column's `InputType` — keel sets
  `textarea` for `TEXT`, `text` for `VARCHAR`. (Earlier builds keyed off
  `Size > 80`, which turned long `VARCHAR`s into textareas; it now trusts
  `InputType`.)
- **Read-only** applies only to primary keys (and FK columns in child rows).

To override per column without changing the schema, seed keel's
`column_display_attribute` table (`table_name, column_name, display_mode,
display_width, display_rows, currency_path`). sail honours four optional
`TableColumn` fields it produces:

| Field          | Effect |
|----------------|--------|
| `DisplayMode`  | `R` read-only (shown display-only; **hidden when empty**, so a new record's audit fields disappear and on edit only populated ones show). `H` hidden everywhere — the new-record builder omits it so the DB default/sequence/trigger fills it. `D` editable, prefilled with the column default on a new record. `I` insert-only — editable while creating, locked once it exists. `U` update-stamp — display-only like `R` in the UI, but keel auto-sets it on every UPDATE (`now()` for timestamps, `user_id` for integers), so `updated_at`/`updated_by` need no DB trigger. Empty/NULL = editable. |
| `display_rows` | Textarea height. `1` forces a single-line input — keep a column `TEXT` (so bulk-loaded values don't overflow) yet render it on one line. |
| `display_width`| Field max-width in px. |
| `currency_path`| Marks a `BIGINT` minor-units column as money and says where its currency is; see [Money](#money). |

`R`/`H`/`I` are also enforced server-side by keel (excluded from generic
INSERT/UPDATE), so the modes are real, not just cosmetic. No rows seeded =
unchanged behaviour. Requires keel with the `column_display_attribute`
feature; rebuild httpsrv after seeding (metadata is read once at startup).

## Account deletion / logout everywhere / push tokens

These are App Store / Play Store compliance primitives from keel. All are opt-in.

### Re-authentication gate

The four sensitive endpoints below require **recent re-authentication** before they will run — pass `password`, `twoFactorCode` or `reauthCode` to prove the user is still present at the keyboard. The shipped components already capture this; only callers using the service methods directly need to do this.

| Method | Required re-auth |
|--------|-----------------|
| `setup2FA(reauth)` | `password` (or `twoFactorCode` when re-rotating) |
| `disable2FA(password, code)` | **both** `password` and current TOTP `code` |
| `deleteAccount(reauth, reason?)` | `password`, `twoFactorCode` or `reauthCode` |
| `logoutEverywhere(reauth)` | `password`, `twoFactorCode` or `reauthCode` |

An account without a password re-authenticates with `reauthCode`, a one-time code sent by `sendReauthCode(channel?)` (`POST /api/user/reauth/send`; no channel prefers email).

The `ReauthCredentials` type is exported as a shared shape:
```typescript
import { ReauthCredentials } from '@nauticana/sail';
const reauth: ReauthCredentials = { password: 'hunter2' };
auth.deleteAccount(reauth, 'Closing my account.').subscribe();
```

### Account deletion

```html
<sail-account-deletion [confirmationText]="'DELETE'" reauthMethod="code"></sail-account-deletion>
```

Typed-confirmation UX: the destructive button is disabled until the user types the exact `confirmationText` (default `DELETE`) **and** re-authenticates. `reauthMethod` (`password` default, or `code`) picks the initial method; the user can switch, and the code path sends, resends and submits a `reauthCode`. The optional reason, at most 80 Unicode code points (keel's limit), is forwarded to the backend. On success, local session is cleared and the router navigates to `config.accountDeletedRoute` (default `/login/local`). `cancelRoute` sets the Cancel link (default `/dashboard`; `null` hides it).

### Logout everywhere

`TrustedDevicesComponent` ships a "Sign out of all devices" button that reveals a password field, then calls `BaseAuthService.logoutEverywhere({ password })` (`POST /api/user/logout-everywhere`). It also displays a single-device-mode banner when configured:

```html
<sail-trusted-devices [singleDeviceSession]="user.singleDeviceSession"></sail-trusted-devices>
```

Pass `singleDeviceSession` from your login response (the field is part of `LoginResponse2FA`). When true, the banner reads: *"This account is in single-device mode — signing in on another device will sign you out here."*

### Push tokens

For mobile apps / web push, register your FCM / APNs token after login:

```typescript
auth.registerPushToken('I', fcmToken, '1.2.3', 'iPhone 15').subscribe();
// On logout or device rotation:
auth.revokePushToken(oldToken).subscribe();
```

Platform codes: `'I'` iOS, `'A'` Android, `'W'` Web. The token acquisition (Capacitor / web-push / Firebase SDK) stays in the consumer app — sail only owns the server call.

| Endpoint | Service method |
|----------|---------------|
| `DELETE /api/user/account` | `deleteAccount(reauth, reason?)` |
| `POST /api/user/logout-everywhere` | `logoutEverywhere(reauth)` |
| `POST /api/user/reauth/send` | `sendReauthCode(channel?)` |
| `POST /api/push/register` | `registerPushToken(platform, token, appVersion?, deviceModel?)` |
| `POST /api/push/revoke` | `revokePushToken(token)` |

### Suggested styles for auth components

```css
/* Consent gate */
.consent-form { display: flex; flex-direction: column; gap: 12px; }
.consent-row { font-size: 14px; line-height: 1.4; }
.consent-hint { display: block; margin-top: 4px; font-size: 12px; color: #666; }

/* OTP input */
.otp-container { display: flex; flex-direction: column; align-items: center; padding: 16px 24px; }
.otp-sent-to { margin: 0; color: #666; font-size: 14px; }
.otp-contact { margin: 4px 0 24px; font-weight: 600; font-size: 16px; }
.otp-digits { display: flex; gap: 8px; margin-bottom: 16px; }
.otp-digit { width: 40px; height: 48px; border: 2px solid #ddd; border-radius: 8px;
             display: flex; align-items: center; justify-content: center;
             font-size: 20px; font-weight: 600; }
.otp-digit.active { border-color: #1976d2; }
.otp-keypad { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;
              width: 100%; max-width: 300px; }
.keypad-key { height: 56px; font-size: 22px; font-weight: 500; border-radius: 12px; }
.keypad-spacer { height: 56px; }

/* Social login */
.social-login { display: flex; flex-direction: column; gap: 8px; align-items: stretch; }
.social-apple-btn { height: 44px; border-radius: 22px; background: #000; color: #fff;
                    border: 0; font-weight: 600; cursor: pointer; }

/* Trusted devices single-device banner */
.single-device-banner { padding: 12px; border-radius: 8px; background: #fff3cd;
                        color: #856404; margin-bottom: 16px; font-size: 14px; }
```

## Updating to the latest version

```bash
npm update @nauticana/sail
```

Or to install a specific version:

```bash
npm install @nauticana/sail@1.0.7
```

## Migrating to v0.5.0

The downstream code adopting this library was previously written against the legacy frontend library (renamed to sail) targeting basis backend (renamed to keel). v0.5.0 aligns sail with keel v0.5.0 and renames all `Basis*` symbols to `Sail*`. There is no backward-compatibility shim — apply every step below.

### 1. Update `package.json`

```diff
-  "@aspect/gui": "github:nauticana/sail"
+  "@nauticana/sail": "^0.5.0"
```

sail is now on the public npm registry. If your project carries a leftover `.npmrc` pointing at GitHub Packages from the legacy setup, **delete it** — the public registry is the default and no override is needed:

```diff
- @nauticana:registry=https://npm.pkg.github.com
```

### 2. Update `tsconfig.json` paths

```diff
-  "@aspect/gui": ["./node_modules/@aspect/gui/src/index"]
+  "@nauticana/sail": ["./node_modules/@nauticana/sail/src/index"]
```

### 3. Rename imports in your `src/`

Find-and-replace across the entire `src/` tree:

| Replace | With |
|---|---|
| `@aspect/gui` | `@nauticana/sail` |
| `BASIS_GUI_CONFIG` | `SAIL_GUI_CONFIG` |
| `BasisGuiConfig` | `SailGuiConfig` |

Both the injection token and the interface were renamed.

### 4. Update OTP flow — opaque `otpToken` replaces `sessionId`

keel v0.5 issues a server-side opaque `otpToken` from `sendOtp()` instead of returning the raw `sessionId` (`= user_account.id`). The token is bound to the user_id in keel's cache for ~5 minutes. The change closes a user-id brute-force vector and removes the `sessionId` / `isNewUser` enumeration leaks.

Wherever you stored the OTP `sessionId`, swap it for `otpToken: string`.

```diff
- readonly sessionId = signal(0);
+ readonly otpToken = signal('');

  // sendOtp response shape:
- // { sessionId: number; isNewUser: boolean }
+ // { otpToken: string }

  this.auth.sendOtp({ contact: phone, purpose: 'login' }).subscribe({
-   next: (resp) => this.sessionId.set(resp.sessionId),
+   next: (resp) => this.otpToken.set(resp.otpToken),
  });

  // verifyOtp request shape:
- this.auth.verifyOtp({ sessionId: this.sessionId(), code }).subscribe(...)
+ this.auth.verifyOtp({ otpToken: this.otpToken(), code }).subscribe(...)

  // resendOtp signature changed:
- this.auth.resendOtp(this.sessionId()).subscribe();
+ this.auth.resendOtp(this.otpToken()).subscribe();
```

`sendOtp()` always returns 200 — even on unknown contacts on the login path, the response shape is identical (with a server-issued fake token). This is intentional anti-enumeration; verify will fail with a generic 401. No client-side handling needed.

`OtpVerifyResponse` no longer carries `isNewUser`. If your app branches on first-time-user, detect it after the JWT lands by inspecting your own user-state load.

### 5. Update consumer subscriptions

`BackendService.list<T>()` returns `Observable<T[]>` (unchanged). It now expects keel to return paginated `{items, limit, offset, total}` and has dropped the legacy "bare array" fallback. If you have an in-house wrapper that calls keel `list` endpoints directly, expect the wrapper shape.

For pagination metadata, use `listPaginated<T>()` with a typed `PageRequest`:

```typescript
backend.listPaginated<MyRow>('orders', undefined, { limit: 50, offset: 0 })
  .subscribe(page => {
    this.rows.set(page.items);
    this.total.set(page.total);
  });
```

### 6. Optional: replace deprecated bootstrap

If you bootstrapped with `provideZoneChangeDetection`, switch to `provideZonelessChangeDetection` (Angular 21 default). The shipped `@nauticana/sail` components are signal-based and zoneless-safe.

### 7. Clean install

```bash
rm -rf node_modules package-lock.json
npm install
ng build
```

Type errors after upgrade fall into two buckets:

- **`Cannot find name 'BasisGuiConfig'`** — you missed a rename in step 3. Search again.
- **`Property 'sessionId' does not exist on type 'OtpResponse'`** — finish step 4 in the file flagged.

### 8. Backend alignment

This library only talks to keel **v0.5.x**. Older keel servers will reject the `otpToken` field on verify with HTTP 400. Upgrade keel and sail together. See [keel/README.md → Migration Guide](https://github.com/nauticana/keel/blob/main/README.md) for the matching backend changes.

## Migrating to v0.7.0 — payout, user payment methods, table actions

The v0.6 / v0.7 line introduced three additive feature groups against keel v0.7.x. All net-new exports; no breaking changes from v0.5.x. Pull what you need.

| Version | Surface |
|---|---|
| **v0.6.0** | Payout onboarding (KYC) + multi-partner account reuse |
| **v0.6.1** | End-user saved payment methods (cards / wallets) |
| **v0.7.0** | `TableAction` — backend-defined custom buttons on table screens |

### 1. New exports

| From | Export | Purpose |
|---|---|---|
| `@nauticana/sail` | `PayoutService` | keel/payout API client — onboarding, reuse, status, bank-version replacement, beneficiary registration |
| `@nauticana/sail` | `PayoutProviderOnboardingComponent` (`<sail-payout-provider-onboarding>`) | Drop-in onboarding step with reuse picker, hosted-KYC handoff, and asynchronous-confirmation output |
| `@nauticana/sail` | `PayoutBankInfoFormComponent` (`<sail-payout-bank-info-form>`) | Tax + payout details form; countries from keel's `country` table, tax-id types from the `tax_id_type` domain |
| `@nauticana/sail` | `UserPaymentMethodService` | Saved-card list / remove / set-default API client |
| `@nauticana/sail` | `UserPaymentMethodsComponent` (`<sail-user-payment-methods>`) | List of saved cards/wallets with set-default + remove |
| `@nauticana/sail` | `TableAction`, `ReusableAccount`, `PayoutOnboardingSession`, `BankInfoFormValue`, `UserPaymentMethod` | Model types |

### 2. New keel endpoints

Make sure your keel deployment exposes these — they're all under `/api/v1/`:

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/v1/payout/onboard/start` | POST | Start provider onboarding; returns `{ url, externalAccountId, expiresAt }` (`url` is empty when confirmation continues asynchronously) |
| `/api/v1/payout/reusable` | POST | List provider accounts the user has on other partners |
| `/api/v1/payout/reusable/link` | POST | Copy a `providerAccountId` onto the active partner's `user_bank_info` row |
| `/api/v1/payout/status` | POST | `{ complete: true }` once the active partner's row has a `providerAccountId` |
| `/api/v1/payout/bank/replace` | POST | Supersede the active bank-info version and insert its replacement atomically; the app must wire the handler's `SealTaxID` hook |
| `/api/v1/payout/beneficiary/register` | POST | Create and link a provider beneficiary from provider-collected details |
| `/api/v1/user_payment_method/set_default` | POST | `{id}` — sets one row as default, clears the rest |
| `/api/v1/user_payment_method/remove` | POST | `{id}` — detaches the method at the provider, then deletes the row (keel v1.2.79) |
| `/api/v1/{table}/{action_name}` | POST | Per-table custom actions resolved from `basis.table_action` |

`list` for `user_payment_method` is keel's generic REST CRUD, auto-scoped to the caller. keel grants no generic DELETE on the table, so removal goes through `remove`.

### 3. Payout onboarding wiring

Drop the two components into a wizard step. Routing between them stays in the consumer app — sail emits events, doesn't navigate.

```html
@switch (step()) {
  @case ('bank') {
    <sail-payout-bank-info-form
        (submitted)="onBankInfo($event)"
        (back)="step.set('plan')">
    </sail-payout-bank-info-form>
  }
  @case ('provider') {
    <sail-payout-provider-onboarding
        (linked)="step.set('done')"
        (started)="step.set('waiting')"
        (pending)="step.set('awaiting-confirmation')"
        (skipped)="step.set('done')"
        (back)="step.set('bank')">
    </sail-payout-provider-onboarding>
  }
}
```

`BankInfoFormValue` is application-layer input, not a generic-CRUD row. In particular, its plaintext `taxId` must be sealed into the `tax_id_encrypted` column and must never be sent through the generic `/api/v1/user_bank_info` CRUD surface. First-time setup goes through the consuming app's registration service. Changes to an existing destination use `PayoutService.replaceBankInfo()`, which calls keel's atomic version-replacement endpoint; wire `PayoutHandler.SealTaxID` so that endpoint seals the plaintext before persistence.

`PayoutService.startOnboarding()` returns a `PayoutOnboardingSession`. When `url` is non-empty, the component emits `started` and navigates to the provider's hosted flow. When `url` is empty, as with Wise email recipients, it emits `pending` instead; consumers must show an awaiting-confirmation state while the recipient completes the provider's email flow. Airwallex apps can pass details collected by the embedded beneficiary component to `PayoutService.registerBeneficiary()`.

For apps that operate on a single keel partner, the reuse picker stays empty and only the "Start onboarding" CTA renders. Multi-partner apps get the picker for free.

### 4. Saved payment methods wiring

```html
<sail-user-payment-methods
    [title]="'Payment Methods'"
    (addClicked)="goToSetupIntent()"
    (defaultChanged)="onDefaultChanged($event)"
    (removed)="onRemoved($event)">
</sail-user-payment-methods>
```

Removing asks first, because the server detaches the method at the provider: `[confirmRemoveTitle]` and `[confirmRemoveAction]` set the copy, and `[confirmRemove]="false"` removes at once. Card brand codes show as names (`amex` as "American Express"); `[brandNames]` adds or overrides names by code.

`(addClicked)` is the only event you must wire — sail intentionally does **not** ship a SetupIntent UI (providers differ too much; consumer flows them through Stripe Elements / Apple Pay / Google Pay / etc.). Listen for the event and route to your own SetupIntent screen.

### 5. TableAction — backend-defined per-table actions

v0.7.0 surfaces a new `TableAction` channel: keel's REST engine ships per-table action buttons from `basis.table_action`. The shipped `TableList`, `TableSearch`, `TableEdit`, and `TableDetail` templates render these automatically (toolbar for table-level actions, per-row icon buttons for record-specific ones). Authorization gating mirrors `canRead`/`canCreate` etc. — `canExecuteAction(action)` is checked against `(authorityObject, authorityCheck, table_name)`.

For your own components that subclass `BaseView` / `BaseForm`, expose the same buttons in your templates:

```html
@for (action of getActions(false); track action.action) {
  @if (canExecuteAction(action)) {
    <button matButton="outlined" type="button"
            [title]="action.caption"
            (click)="executeAction(action)">
      @if (action.icon) { <mat-icon>{{ action.icon }}</mat-icon> }
      {{ action.caption }}
    </button>
  }
}

@for (action of getActions(true); track action.action) {
  @if (canExecuteAction(action)) {
    <button matIconButton type="button"
            [title]="action.caption"
            (click)="executeAction(action, record)">
      <mat-icon>{{ action.icon || 'play_arrow' }}</mat-icon>
    </button>
  }
}
```

`executeAction()` is provided by sail's table components (it POSTs the row's primary-key columns to `action.method`). If you wrote your own subclass and want the same behaviour, inject `BackendService` and call `backendService.executeAction(action.method, body)`. The `body` is `{}` for table-level actions and the row PK (via `primaryKeyValues(record)`) for record-specific ones.

### 6. Backend alignment

v0.6 / v0.7 require keel **v0.7.x**. The earlier `keel v0.5.x` server doesn't expose `/api/v1/payout/*`, `/api/v1/payment-methods/set-default`, or the `basis.table_action` seed data. Upgrade keel and sail together.

## Migrating to v0.8.0 — signal-driven modernization

v0.8.0 finishes the Angular-signals migration that v0.5–v0.7 started incrementally. Every `@Input()` / `@Output()` decorator, `EventEmitter`, plain-field-on-`BaseTable` access, and legacy Material M2 button selector is gone. Downstream code that extends sail's abstract classes or copies its template patterns will need the steps below — there is no shim.

The TS-side core peer requirements bump with this release:

| | v0.7.x | v0.8.x |
|---|---|---|
| Angular | `^21.0.0` | `^21.2.0` |
| TypeScript | `~5.9.2` | `~6.0.3` |

### 1. `BaseTable.tableName` is now a `WritableSignal<string>`

The single highest-impact change. Before:

```typescript
// BaseTable
tableName = '';

// Subclass
@Input() override tableName = '';

// In your code
if (this.tableName === 'orders') { ... }
this.tableName = 'orders';

// In your template
[tableName]="tableName"
{{ tableName }}
```

After:

```typescript
// BaseTable
readonly tableName: WritableSignal<string> = signal('');

// In your code
if (this.tableName() === 'orders') { ... }
this.tableName.set('orders');

// In your template
[tableName]="tableName()"
{{ tableName() }}
```

If your subclass exposes `tableName` as a route/parent input, declare an aliased `input()` and sync it into the inherited signal in the constructor:

```typescript
import { effect, input } from '@angular/core';

export class YourTableComponent extends BaseForm {
  readonly tableNameInput = input('', { alias: 'tableName' });

  constructor() {
    super();
    effect(() => {
      const v = this.tableNameInput();
      if (v) this.tableName.set(v);
    });
  }

  ngOnInit() {
    // Route-data fallback now uses .set(), not assignment:
    if (!this.tableName() && data['tableName']) this.tableName.set(data['tableName']);
  }
}
```

### 2. `BaseView.apiName` and `BaseView.dialogComponent` are signals too

Same migration path as `tableName`. The TableList/TableLookup pattern in v0.5–v0.7 read these as plain strings and assigned in `ngOnInit`; they are now `WritableSignal<string>` / `WritableSignal<any>`. Update subclass code:

```diff
- if (!this.apiName && data['apiName']) this.apiName = data['apiName'];
- this.backendService.list<MyRow>(this.apiName, terms).subscribe(...);
+ if (!this.apiName() && data['apiName']) this.apiName.set(data['apiName']);
+ this.backendService.list<MyRow>(this.apiName(), terms).subscribe(...);
```

If you bind `[apiName]` / `[dialogComponent]` on a sail subclass from a parent template, declare aliased inputs and sync via `effect()`, exactly like `tableNameInput` above.

### 3. `@Input()` / `@Output()` → `input()` / `output()`

Every decorator-based input/output across sail is now signal-based. Update your own components to match. The signal-input requires calling the field as a function inside the class and in templates.

```diff
- @Input() title = 'Payments';
- @Output() saved = new EventEmitter<Payment>();
+ readonly title = input('Payments');
+ readonly saved = output<Payment>();

  // class body
- this.title           // string
- this.saved.emit(p);
+ this.title()         // string (signal read)
+ this.saved.emit(p);  // unchanged

  // template
- {{ title }}
+ {{ title() }}
```

`EventEmitter` is no longer imported from `@angular/core` in sail; outputs created with `output<T>()` are returned as `OutputEmitterRef<T>` with the same `.emit(v)` API.

For inputs whose **parent value can change at runtime** and you also want a local writable copy (the old "default value, then override in `ngOnInit`" pattern), use the alias + effect template above. If you only need the parent value reactively, just call `this.foo()` everywhere.

### 4. Inline component templates moved to sibling `.html`

`UserPaymentMethodsComponent`, `PayoutBankInfoFormComponent`, and `PayoutProviderOnboardingComponent` no longer ship inline `template:` strings — they reference `templateUrl: './*.html'` in the same folder. The compiled output is identical; downstream consumers that just import the component classes need no change. If you have a fork that edits these templates inline, port your edits into the new `.html` files.

### 5. Clean install + recompile

```bash
rm -rf node_modules package-lock.json
npm install
ng build
```

Type errors after the upgrade fall into four buckets:

- **`This expression is not callable. Type 'String' has no call signatures.`** — a template still reads `tableName` / `apiName` as a plain field. Add `()`. See step 1.
- **`Cannot assign to 'tableName' because it is a read-only property.`** — a subclass declared `readonly tableName = input('')`, conflicting with the inherited writable signal. Use the `tableNameInput = input('', { alias: 'tableName' })` + `effect()` pattern from step 1 instead.
- **`Property 'X' does not exist on type 'EventEmitter<T>'.`** — you still import `EventEmitter`. Replace the field with `output<T>()` per step 3.
- **`'@Input' is deprecated`** / Angular language-service squiggles on decorators — step 3.

## Migrating to v0.8.1 — selector standardisation, OOP cleanup, keel v0.8.3 alignment

v0.8.1 is a polish pass on top of v0.8.0's signal migration. The biggest change is **the component selector prefix**: every sail component is now `sail-*`, where v0.8.0 still shipped a mix of `app-*` (older components) and `sail-*` (the v0.6 / v0.7 additions). The rest of the release is internal OOP cleanup that's mostly invisible to downstream code, plus a TypeScript downgrade and a keel pin.

| | v0.8.0 | v0.8.1 |
|---|---|---|
| keel | `v0.8.0` | `v0.8.3` |
| TypeScript | `~6.0.3` | `~5.9.3` |
| Component selector prefix | `app-*` (older) + `sail-*` (newer) | `sail-*` (uniform) |

### 1. Selector rename — `app-*` → `sail-*` (and `table-*` / `dynamic-field` / `record-form` → `sail-*`)

Every sail component selector now starts with `sail-`. **This is the breaking change**: any downstream template that embeds a sail component needs the prefix updated. Search-and-replace across your templates:

| Old | New |
|---|---|
| `<app-navigation>` | `<sail-navigation>` |
| `<app-login>` | `<sail-login>` |
| `<app-register>` | `<sail-register>` |
| `<app-chpass>` | `<sail-chpass>` |
| `<app-confirm-register>` | `<sail-confirm-register>` |
| `<app-confirm-chpass>` | `<sail-confirm-chpass>` |
| `<app-twofactor-setup>` | `<sail-twofactor-setup>` |
| `<app-twofactor-verify>` | `<sail-twofactor-verify>` |
| `<app-trusted-devices>` | `<sail-trusted-devices>` |
| `<app-account-deletion>` | `<sail-account-deletion>` |
| `<app-consent-gate>` | `<sail-consent-gate>` |
| `<app-otp-input>` | `<sail-otp-input>` |
| `<app-social-login>` | `<sail-social-login>` |
| `<app-plan-selector>` | `<sail-plan-selector>` |
| `<app-checkout-button>` | `<sail-checkout-button>` |
| `<app-payment-methods>` | `<sail-payment-methods>` |
| `<table-list>` | `<sail-table-list>` |
| `<table-search>` | `<sail-table-search>` |
| `<table-edit>` | `<sail-table-edit>` |
| `<table-detail>` | `<sail-table-detail>` |
| `<table-lookup>` | `<sail-table-lookup>` |
| `<table-report>` | `<sail-table-report>` |
| `<table-form>` | `<sail-table-form>` |
| `<record-form>` | `<sail-record-form>` |
| `<dynamic-field>` | `<sail-dynamic-field>` |

The payout / user-payment-method selectors (`<sail-payout-bank-info-form>`, `<sail-payout-provider-onboarding>`, `<sail-user-payment-methods>`) were already on `sail-*` in v0.7.0 — no change there.

**Why:** the Angular style guide assigns `app-*` to the consumer application (Angular CLI defaults to it for new components). A library shipping `app-*` selectors collides with the downstream's own components and reads ambiguously in mixed templates. v0.8.1 makes the prefix uniform across sail and unambiguous against your code.

### 2. Internal: TableAction template-method pull-up

`executeAction()` was duplicated three times across `TableList`, `TableSearch`, and `TableDetail` in v0.8.0. v0.8.1 moves the body into `BaseTable` with two `protected` hooks:

```typescript
protected beforeExecuteAction(action: TableAction, record?: Record<string, unknown>): boolean { return true; }
protected onActionSuccess(action: TableAction, record?: Record<string, unknown>): void { /* no-op */ }
```

**For your subclasses:** if you have a custom view that extends `BaseTable` / `BaseForm` / `BaseView` and renders the action toolbar, you no longer write your own `executeAction()` — inherit it. Override `onActionSuccess()` to refresh your screen (the way `TableList` re-fetches) and `beforeExecuteAction()` to add per-screen pre-flight guards (the way `TableDetail` blocks unsaved rows).

**For your templates:** unchanged. Action buttons still call `(click)="executeAction(action, record)"`.

**Bonus:** `TableEdit` now renders per-record actions too (v0.8.0 was missing them) and re-fetches the record after a successful action.

### 3. Internal: `BaseAsync` pulled up onto 5 more components

`ChpassComponent`, `ConfirmChpassComponent`, `ConfirmRegisterComponent`, `TwoFactorSetupComponent`, and `TwoFactorVerifyComponent` were re-declaring their own `errorMessage` / `successMessage` signals and hand-rolled subscribe blocks. They now `extends BaseAsync` and use `this.run(obs, onSuccess, fallback)` — public template API is unchanged (`{{ errorMessage() }}` / `{{ successMessage() }}` still work).

### 4. Internal: `BaseRestService` + `requireAuth()` + `openRecordDialog()` + `linkedSignal` alias-inputs

- **`BaseRestService`** (`src/service/base_rest.service.ts`) owns the shared `inject(HttpClient)` and `url(path)` helper. `BackendService`, `BaseAuthService`, `BillingService`, `PayoutService`, and `UserPaymentMethodService` all extend it. The 27 hand-spelled `RestURL.httpHost + RestURL.xURL` getters in `BaseAuthService` are now `readonly` fields built via `this.url(...)`.
- **`BaseTable.requireAuth(check, verb)`** replaces 8 copies of `alert('Missing authorization to … records')` across the codebase.
- **`BaseView.openRecordDialog(record, isNew)`** collapses the duplicated `addRecord` / `editRecord` dialog-open bodies.
- **`linkedSignal`** replaces the v0.8.0 `input() + signal + effect()` pattern across `TableList`, `TableSearch`, `TableEdit`, `TableDetail`, and `DynamicField`. One-line declarations per field; behaviour is unchanged (empty input doesn't override a `.set()` value).

If your downstream component extends `BaseTable` / `BaseView` and uses the alias-input pattern from v0.8.0 (`input + effect`), you can optionally migrate to `linkedSignal` — but the old pattern still compiles.

```typescript
import { input, linkedSignal } from '@angular/core';

export class MyView extends BaseView {
  // Aliased input MUST be public — Angular's strict template type-checker
  // resolves `[tableName]="x"` from a parent template back to this field
  // by name, and a `private` / `protected` modifier rejects the binding
  // with TS2445. The override signal can be any visibility.
  readonly tableNameInput = input('', { alias: 'tableName' });

  override readonly tableName = linkedSignal<string, string>({
    source: () => this.tableNameInput(),
    computation: (v, prev) => v || prev?.value || '',  // preserve .set() when input goes empty
  });
}
```

The `computation` callback runs whenever the source changes. Returning `v || prev?.value` gives "use the bound value if provided, else keep the last non-empty value we had locally" — same semantics the v0.8.0 `effect()` carried.

### 5. Internal: `BaseTable.caption` is no longer memoised; `Navigation.allMenuItems` via `toSignal`

`getCaption()` and `colCaption()` previously cached on first read, so `tableName` updates after first render returned stale captions. They now recompute each call (cost is negligible). `Navigation` reads `allMenuItems` via `toSignal(getMenus(), { initialValue: [] })` instead of a manual `subscribe` in `ngOnInit`.

### 6. TypeScript pinned to `~5.9.3`

`@angular/compiler-cli@21.2` declares `typescript >=5.9 <6.1` as a peer, but downstream projects report that TS `6.0.3` requires `--legacy-peer-deps` on `npm install` because of transitive package mismatches. To keep the install path clean for all consumers, v0.8.1 pins to `~5.9.3`. Bump your downstream's `package.json` to match:

```diff
- "typescript": "~6.0.x"
+ "typescript": "~5.9.3"
```

### 7. Clean install + recompile

```bash
rm -rf node_modules package-lock.json
npm install
ng build
```

Expected errors after the upgrade:

- **`'app-*' is not a known element`** — selector rename, see step 1.
- **`'@Output' is deprecated`** — leftover from the v0.8.0 migration; finish it.
- **`peerinvalid` / `--legacy-peer-deps` prompts on `npm install`** — your project still has TS 6.x. Downgrade per step 6.
- **`TS2445: Property 'xInput' is protected and only accessible within class …`** during `ng build` from a downstream project, pointing at sail's own `*.html` files (e.g. `[tableName]="..."` in `table_edit.html`) — upgrade to sail `v0.8.1` patch (published after the initial v0.8.1 cut) where the aliased input fields are public. The cause: Angular's strict template type-checker resolves the alias back to the declared field, so `input('', { alias: 'tableName' })` declared as `protected readonly tableNameInput` is unreachable from the parent template that binds `[tableName]=…`. The fix in your own subclasses, if you copied the v0.8.1 pattern: drop the `protected` / `private` modifier on any aliased `input()` field, leave it `readonly`.

### 8. Backend alignment

v0.8.1 targets **keel v0.8.3**. The shared keel API surface didn't grow in this release; the version pin tracks keel's matching v0.8.x line. See [keel/README.md → Migration Guide](https://github.com/nauticana/keel/blob/main/README.md) for the matching backend changes.

## Migrating to v0.8.2 — server-driven OTP resend cooldown

Additive change. v0.8.1 consumers keep compiling.

### What changed

`OtpResponse` (model/auth.ts) gained an optional `resendCountdownSec?: number` field. keel v0.8.4 populates it from `--otp_ttl_seconds` so the resend timer in `OtpInputComponent` can match the OTP code's actual server-side lifetime instead of relying on the client-side fallback (still 30s for back-compat with older keel deployments / dev mocks that don't return the field).

```ts
export interface OtpResponse {
  otpToken: string;
  resendCountdownSec?: number;   // NEW — present when keel >= v0.8.4
}
```

`OtpInputComponent.resendCountdownSec` (input, default 30) is **unchanged**. The recommended pattern is for the page that calls `sendOtp` to capture `res.resendCountdownSec` from the response and pass it to the input so the timer reflects server intent.

### Adoption

Two-step plumbing on the page that owns the OTP screen:

1. **Capture from the send response.** After `auth.sendOtp({...}).subscribe(...)`, store `res.resendCountdownSec` in component state and forward it via router state when navigating to the confirm screen.

   ```ts
   this.auth.sendOtp({ contact, contactType, purpose: 'login' }).subscribe({
     next: (res) => {
       this.router.navigate(['/login/confirm'], {
         state: {
           otpToken: res.otpToken,
           contact,
           resendCountdownSec: res.resendCountdownSec,   // forward server value
         },
       });
     },
   });
   ```

2. **Read on the confirm screen + bind to the input.** Default a local signal to 30 (the legacy fallback) so older keels and the dev OTP mock keep working, then overwrite from router state and from `onResend` responses.

   ```ts
   readonly resendCountdownSec = signal(30);

   constructor() {
     const state = this.router.getCurrentNavigation()?.extras.state;
     if (state && typeof state['resendCountdownSec'] === 'number') {
       this.resendCountdownSec.set(state['resendCountdownSec']);
     }
   }

   onResend() {
     this.auth.sendOtp({...}).subscribe({
       next: (res) => {
         if (typeof res.resendCountdownSec === 'number') {
           this.resendCountdownSec.set(res.resendCountdownSec);
         }
       },
     });
   }
   ```

   ```html
   <sail-otp-input
     [contact]="contact()"
     [resendCountdownSec]="resendCountdownSec()"
     (codeComplete)="verifyOtp($event)"
     (resend)="onResend()" />
   ```

### Backend alignment

v0.8.2 targets **keel v0.8.4**. The new `resendCountdownSec` response field is documented in [keel/README.md → Migration Guide (v0.8.4)](https://github.com/nauticana/keel/blob/main/README.md). Sail will tolerate older keels that don't return the field — the input falls back to its 30s default.

## Migrating to v0.9.0 — server-set trusted-device cookie

**Breaking change.** v0.9.0 adopts keel's v0.9 trusted-device model: the "trust this device" credential moves from a client-supplied `deviceFingerprint` string to a server-minted, HttpOnly `keel_td` cookie. This closes two weaknesses in the old scheme — the client picked the fingerprint value (so a malicious client could replay a known fingerprint across users), and keel stored it in plaintext (so a DB leak handed an attacker direct 2FA-bypass material). The new secret is server-generated, returned only via `Set-Cookie`, and stored as a SHA-256 hash.

This release targets **keel v0.9** (the "bdsmail upstream" trusted-device rework). It will **not** interoperate correctly with keel < v0.9 — older keels expect the `deviceFingerprint` field that sail no longer sends, so "trust this device" silently fails. Upgrade the backend in lockstep.

### What changed in the public API

| Symbol | Before (v0.8.x) | After (v0.9.0) |
|---|---|---|
| `BaseAuthService.login()` | `login(username, password, deviceFingerprint?)` | `login(username, password)` |
| `BaseAuthService.verify2FALogin()` | `verify2FALogin(code, trustDevice?, deviceFingerprint?, deviceName?)` | `verify2FALogin(code, trustDevice?, deviceName?)` |
| `TwoFactorVerifyRequest` (model) | had `deviceFingerprint?: string` | field removed |
| `TrustedDevice` (model) | had `fingerprint: string` | field removed (keel no longer returns it — it was the bypass credential) |

`trustDevice` and `deviceName` are unchanged — `deviceName` is still a real field keel records as the human-readable label in the trusted-device list.

### Migration steps

Most consumers use sail's bundled `LoginComponent` / `TwoFactorVerifyComponent` and **need no code changes** — those components were updated internally. Steps below apply only if you call the auth API directly or wrap these components.

1. **Drop the `deviceFingerprint` argument** from any direct call to `login()` or `verify2FALogin()`:

   ```diff
   - this.auth.login(username, password, this.getDeviceFingerprint());
   + this.auth.login(username, password);

   - this.auth.verify2FALogin(code, trustDevice, this.getDeviceFingerprint(), deviceName);
   + this.auth.verify2FALogin(code, trustDevice, deviceName);
   ```

2. **Delete any client-side fingerprint generation.** The old `crypto.randomUUID()` → `localStorage['deviceFingerprint']` pattern is dead — the server owns the credential now. You can also clear the stale key:

   ```ts
   localStorage.removeItem('deviceFingerprint');
   ```

3. **Stop reading `TrustedDevice.fingerprint`.** It no longer exists on the type. If you rendered a "this device" badge by comparing it to a stored fingerprint, **remove that** — the credential is an HttpOnly cookie, so JavaScript cannot read it and the current device is no longer identifiable client-side. sail removed the badge from its own `TrustedDevicesComponent`.

4. **Confirm credentialed CORS on the backend.** This is the one operational step that is easy to miss. The `keel_td` cookie only round-trips on credentialed requests. sail sends `withCredentials: true` automatically, but the keel `HttpBackend` must cooperate — see [Enabling 2FA → Cross-origin cookie requirement](#cross-origin-cookie-requirement). Same-origin deployments need nothing; cross-origin deployments need `AllowCredentials: true` and an exact (non-wildcard) `Origin`.

### Existing trusted-device rows

No data migration needed. Rows written under the old plaintext-fingerprint scheme will never match the new hashed lookup and expire naturally via their 30-day `expires_at`. Affected users are prompted for 2FA on their next login and can re-opt into "trust this device". (Backends that want to clean up early: `DELETE FROM user_trusted_device WHERE LENGTH(device_fingerprint) <> 64` — new hashes are exactly 64 hex chars.)

### Backend alignment

v0.9.0 targets **keel v0.9**. The full backend contract is documented in [keel/README.md → Trusted-device model (v0.9) and Migration from v0.8 trusted-device API](https://github.com/nauticana/keel/blob/main/README.md). Verify your backend sets `AllowCredentials` (cross-origin only) before rolling out.

## Migrating to v1.0.7 — interceptor scoping, 2FA-verify return type

Additive for the bundled components; the notes below apply only if you call the auth API directly or relied on the interceptors mutating non-keel traffic.

- **Interceptors are now scoped to the keel host.** `authInterceptor` only attaches the JWT to the configured backend's `/api/` URLs (set via `configureRestUrls(host)`), and `apiResponseInterceptor` only unwraps / passes through responses from keel URLs. Requests to other origins are left untouched — the JWT no longer leaks to a third-party URL that merely contains `/api/`. If you routed non-keel calls through these interceptors expecting them to mutate the payload, handle that in your own interceptor.
- **`apiResponseInterceptor` preserves the original error shape.** It no longer flattens `HttpErrorResponse.error` to a string, so `err.error.detail` / `err.error.message` (keel's RFC 7807 ProblemDetail) reach your components intact — matching what `BaseAsync` already reads.
- **`verify2FALogin()` now returns `Observable<TwoFactorVerifyResponse>`** instead of subscribing internally and returning `void` — mirroring `verifyBackupCode()`, so a component can show loading / invalid-code state. **You must subscribe** for the request to fire. The bundled `TwoFactorVerifyComponent` is already updated; only direct callers need to change:

  ```diff
  - this.auth.verify2FALogin(code, trustDevice, deviceName);
  + this.auth.verify2FALogin(code, trustDevice, deviceName).subscribe();
  ```

- **`<sail-checkout-button>` `priceId` is now optional**, so setup-mode (save-card) works as documented — omit `[priceId]` for `[mode]="'setup'"`. Subscription / payment modes without a price now surface an inline error instead of a 400.

## Modernization items

When you extend sail in your own app, apply the same patterns sail itself follows. Downstream projects that copied templates or scaffolding from earlier sail versions will benefit from the same sweep. This list is a checklist — none are sail-specific.

### Templates

- **Native control flow.** Use `@if` / `@for` / `@switch` / `@let` blocks. `*ngIf`, `*ngFor`, `*ngSwitch` are legacy.
- **Bindings, not directives, for class / style.** `[class.foo]="cond"`, `[style.width.px]="n"` — don't use `ngClass` / `ngStyle`.
- **Material 21 M3 button selectors.** See step 5 above. `mat-raised-button` / `mat-stroked-button` etc. work but are not the current API.
- **No `color="primary|accent|warn"` on Material components.** Use the `.primary` / `.accent` / `.warn` global CSS classes.
- **Template spread inside expressions** (Angular 21). When you have a TS helper that only exists to merge objects for a binding, fold it into the template: `[config]="{ ...base, label: 'Override' }"`, `[items]="[...defaults, ...extra]"`, `[out]="fn(...args)"`. (Note: only valid inside array literals, object literals, or call expressions — there is no JSX-style host-attribute spread.)
- **No structural directive on the same element as a component selector.** Already enforced by native control flow.

### Components and directives

- **Signal-based inputs/outputs.** `input()` / `output()` instead of `@Input()` / `@Output()`. Read as `this.x()` / `{{ x() }}`. **Keep `input()` / `output()` fields publicly accessible** (`readonly` without `private`/`protected`). Angular's strict template type-checker resolves an `{ alias: 'foo' }` back to the declared field name and rejects parent bindings against a non-public field with TS2445.
- **`model()` for two-way bindings.** When the parent needs `[(value)]` binding semantics, declare `value = model('')` rather than rolling your own `@Output() valueChange`.
- **`inject()` for dependencies.** No constructor parameter injection. Field-level `inject(Token)` keeps the constructor zero-arg and lets the class be subclassed without parameter forwarding.
- **`ChangeDetectionStrategy.OnPush` on every component.** Signal-based code is fully compatible with OnPush; without it, change detection still runs needlessly.
- **`host: { ... }` metadata, not `@HostBinding` / `@HostListener`.** Same effect, no decorators.
- **Omit `standalone: true`.** It's the default in Angular v20+. Setting it explicitly is noise.
- **Move HTML and styles to sibling files** when they grow past a few lines (`templateUrl: './*.html'`, `styleUrl: './*.scss'` or `styles: '...'`).

### State and reactivity

- **`signal()` for component state**, `computed()` for derived state, `effect()` for side effects that depend on signals. Don't roll your own `BehaviorSubject` for local UI state.
- **`linkedSignal()`** for "use this input value by default, but allow local override" patterns.
- **`takeUntilDestroyed()`** on long-lived observables (`valueChanges`, `route.queryParams`, `route.paramMap`, custom intervals). One-shot HTTP requests can skip it, but `valueChanges` and route streams must have it. Call it in a constructor or other injection context.
- **`toSignal()`** for converting an `Observable<T>` into a signal at component boundaries — useful for `BillingService.listPlans()` and similar one-shots you read in templates.
- **No `mutate()` on signals** — it was removed. Use `update(fn)` or `set(newValue)`.

### Router

- **Standalone `isActive(url, router, options?)` function** from `@angular/router`. Returns `Signal<boolean>`. `Router.prototype.isActive(...)` was `@deprecated` in Angular 21.1.
- **`provideRouter([...])` for bootstrap.** No `RouterModule.forRoot`.
- **Component input binding** for route params: enable `withComponentInputBinding()` and declare `id = input.required<string>()` on the routed component — drops the `ActivatedRoute` injection.

### HTTP

- **`provideHttpClient(withInterceptors([...]))`.** No `HttpClientModule`.
- **Functional interceptors**, not class-based — sail's `authInterceptor` and `apiResponseInterceptor` are already functional; follow the same shape for your own.

### Forms

- **Reactive forms over template-driven.** sail uses `FormGroup` / `FormBuilder` throughout.
- **`fb.nonNullable.group({...})`** for strict typing. Avoids `string | null` everywhere.

### Bootstrap

- **`bootstrapApplication()` with standalone components.** No `@NgModule`, no `AppModule`.
- **`provideZonelessChangeDetection()`** — Angular's default. sail's components are signal-based and zoneless-safe.

### Images

- **`NgOptimizedImage`** for static `<img>` with known dimensions. **Exception:** base64 / data URIs aren't supported by `NgOptimizedImage` — use a plain `<img>` for those (the 2FA QR code in `TwoFactorSetupComponent` is the canonical case).

### Tooling

- **Angular `^22.3.3`** for the matching set: core, common, compiler, forms, platform-browser, router; **`^22.3.4`** for cdk and material.
- **TypeScript `~6.0.3`**: Angular 22.3 accepts `>=6.0 <6.1`; TypeScript 7, the native compiler, is not supported yet.
- **Node `^22.22.3`, `^24.15.0` or `>=26`**, the Angular 22 compiler's engines range.
- **`npm update`** periodically to pull patch releases within the caret range.
