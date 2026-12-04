export const RestURL = {
  httpHost: '',
  api_prefix: '/api/',
  appdataURL: '/api/config/appdata',
  loginURL: '/public/login/local',
  tokenRefreshURL: '/public/token/refresh',   // rotates {refreshToken} → new {token, refreshToken}
  logoutURL: '/public/logout',                // revokes {refreshToken}
  realtimeURL: '/public/ws',                  // keel realtime.Hub handshake; single-use ?ticket=
  realtimeTicketURL: '/api/ws/ticket',        // mints {ticket, expiresIn} for one handshake
  loginGoogleURL: '/public/login/google',
  registerURL: '/public/register',
  chpassURL: '/public/password/change',       // keel revokes every refresh token on success
  forgotPasswordURL: '/public/password/forgot',
  confirmRegisterURL: '/public/register/confirm',
  registerExchangeURL: '/public/register/exchange',
  registerPartnerURL: '/api/register/partner',
  plansURL: '/public/plans',
  countriesURL: '/public/countries',
  confirmChpassURL: '/public/password/reset',
  twoFactorSetupURL: '/api/user/2fa/setup',
  twoFactorVerifyURL: '/api/user/2fa/verify',          // authenticated — confirms setup
  twoFactorDisableURL: '/api/user/2fa/disable',
  twoFactorLoginVerifyURL: '/public/2fa/verify',        // public — login-time TOTP verify
  twoFactorBackupVerifyURL: '/public/2fa/backup-verify', // public — login-time backup verify
  trustedDeviceListURL: '/api/user/trusted-device/list',
  trustedDeviceRegisterURL: '/api/user/trusted-device/register',
  trustedDeviceRevokeURL: '/api/user/trusted-device/revoke',
  sessionListURL: '/api/user/sessions',
  sessionRevokeURL: '/api/user/sessions/revoke',
  // keel GrantHandler (v1.2.112): the signed-in user's OAuth grants.
  oauthGrantsURL:      '/api/user/oauth-grants',
  oauthGrantRevokeURL: '/api/user/oauth-grants/revoke',
  checkoutURL:       '/api/billing/checkout',
  subscriptionURL:   '/api/billing/subscription',
  cancelSubURL:      '/api/billing/subscription/cancel',
  changePlanURL:     '/api/billing/subscription/change',
  checkChangeURL:    '/api/billing/subscription/change/check',
  seatsURL:          '/api/billing/subscription/seats',
  invoicesURL:       '/api/billing/invoices',
  paymentMethodsURL: '/api/billing/payment-methods',
  portalURL:         '/api/billing/portal',
  setupIntentURL:    '/api/billing/setup-intent',
  usageURL:          '/api/billing/usage',
  // OTP / social / push / account-lifecycle endpoints
  otpSendURL:          '/public/otp/send',
  otpVerifyURL:        '/public/otp/verify',
  otpResendURL:        '/public/otp/resend',
  loginSocialURL:      '/public/login/social',
  // Tenant single sign-on (keel SSOHandler): top-level navigations, never XHR.
  ssoStartURL:         '/public/sso/start',
  ssoSamlMetadataURL:  '/public/sso/saml/metadata',
  logoutEverywhereURL: '/api/user/logout-everywhere',
  deleteAccountURL:    '/api/user/account',
  reauthSendURL:       '/api/user/reauth/send',
  // Self-service profile (keel ProfileHandler). GET profileURL reads the
  // current profile; POST updates name/locale. Email/phone are verify-before-
  // apply (request → confirm). A consumer whose backend mounts these under a
  // different prefix overrides them via configureRestUrls.
  profileURL:             '/api/user/profile',
  profileEmailURL:        '/api/user/profile/email',
  profileEmailConfirmURL: '/api/user/profile/email/confirm',
  profilePhoneURL:        '/api/user/profile/phone',
  profilePhoneConfirmURL: '/api/user/profile/phone/confirm',
  // Notification inbox (keel InboxHandler, v1.2.71+).
  notificationsURL:            '/api/notifications',
  notificationsMarkReadURL:    '/api/notifications/mark_read',
  notificationsMarkAllReadURL: '/api/notifications/mark_all_read',
  pushRegisterURL:     '/api/push/register',
  pushRevokeURL:       '/api/push/revoke',
  // Payout — keel/payout endpoints. keel mounts PayoutHandler.Routes(prefix)
  // under the app's REST prefix; these defaults assume the conventional
  // '/api/v1'. Payout routes are not in the Apis dictionary, so the version
  // cannot be derived at runtime — apps mounting elsewhere MUST override
  // these via configureRestUrls.
  payoutOnboardStartURL: '/api/v1/payout/onboard/start',
  payoutReusableURL:     '/api/v1/payout/reusable',
  payoutReusableLinkURL: '/api/v1/payout/reusable/link',
  payoutStatusURL:       '/api/v1/payout/status',
  payoutBankReplaceURL:  '/api/v1/payout/bank/replace',
  payoutBeneficiaryURL:  '/api/v1/payout/beneficiary/register',
  // Agency — keel/agency endpoints. The authenticated paths follow the same
  // conventional /api/v1 mount as payout; inviteInfo is intentionally public.
  agencyEnrollURL:           '/api/v1/agency/enroll',
  agencyProfileURL:          '/api/v1/agency/profile',
  agencyClientsURL:          '/api/v1/agency/clients',
  agencyInviteClientURL:     '/api/v1/agency/clients/invite',
  agencyCancelClientURL:     '/api/v1/agency/clients/cancel',
  agencyBillingModelURL:     '/api/v1/agency/billing-model',
  agencyEarningsURL:         '/api/v1/agency/earnings',
  agencyPayoutProfileURL:    '/api/v1/agency/payout-profile',
  agencyInviteInfoURL:       '/public/agency/invite',
  agencyAcceptInviteURL:     '/api/v1/agency/invite/accept',
  agencyDelegationURL:       '/api/v1/agency/delegation',
  agencyRevokeDelegationURL: '/api/v1/agency/delegation/revoke',
  agencyDelegationRolesURL:  '/api/v1/agency/delegation/roles',
  // User payment methods — list is keel's generic REST CRUD; set_default and
  // remove are keel UserPaymentMethodHandler table actions.
  paymentMethodSetDefaultURL: '/api/v1/user_payment_method/set_default',
  paymentMethodRemoveURL:     '/api/v1/user_payment_method/remove',
  // Partner documents — keel DocumentHandler, mounted at its TableActionPath shape.
  partnerDocumentUploadURL:  '/api/v1/partner_document/upload',
  partnerDocumentPreviewURL: '/api/v1/partner_document/preview',
  partnerDocumentReviewURL:  '/api/v1/partner_document/review',
  // keel ApprovalPolicyHandler.
  approvalPolicySetURL:             '/api/v1/approval_policy/set',
  approvalPolicyConfirmURL:         '/api/v1/approval_policy/confirm',
  approvalPolicyPlatformURL:        '/api/v1/approval_policy/platform',
  approvalPolicySetPlatformURL:     '/api/v1/approval_policy/set_platform',
  approvalPolicyConfirmPlatformURL: '/api/v1/approval_policy/confirm_platform',
  // keel MembershipHandler.
  partnerStaffURL:         '/api/v1/partner_user/staff',
  partnerGrantRoleURL:     '/api/v1/partner_user/grant_role',
  partnerRevokeRoleURL:    '/api/v1/partner_user/revoke_role',
  partnerEndMembershipURL: '/api/v1/partner_user/end',
  partnerInviteURL:        '/api/v1/partner_user/invite',
  partnerAcceptInviteURL:  '/api/v1/partner_user/accept_invite',
};

/** Call this at app startup to set the backend host URL */
export function configureRestUrls(httpHost: string, overrides?: Partial<typeof RestURL>) {
  RestURL.httpHost = httpHost;
  if (overrides) {
    Object.assign(RestURL, overrides);
  }
  // A trailing slash would make url() produce host//api/... while the
  // interceptor matchers look for host/api/... — normalize once here.
  if (RestURL.httpHost.endsWith('/')) {
    RestURL.httpHost = RestURL.httpHost.slice(0, -1);
  }
}

/** Configured host without a trailing slash, so `host + '/api/'` never yields `//api/`. */
function normalizedHost(): string {
  const host = RestURL.httpHost;
  return host.endsWith('/') ? host.slice(0, -1) : host;
}

/**
 * True when `url` targets the configured keel backend's authenticated `/api/`
 * surface. Used to scope the JWT interceptor so the token is never attached to
 * a third-party origin that merely happens to contain `/api/` in its path.
 */
export function isKeelApiUrl(url: string): boolean {
  const host = normalizedHost();
  return host ? url.startsWith(host + '/api/') : url.startsWith('/api/');
}

/**
 * True when `url` targets the keel backend's API surface (`/api/` or
 * `/public/`). Used to scope the response interceptor's envelope-unwrapping so
 * third-party responses — and non-API fetches from the backend host (assets,
 * health checks) — pass through untouched.
 */
export function isKeelUrl(url: string): boolean {
  const host = normalizedHost();
  if (host) return url.startsWith(host + '/api/') || url.startsWith(host + '/public/');
  return url.startsWith('/api/') || url.startsWith('/public/');
}
