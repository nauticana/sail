import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseRestService } from './base_rest.service';
import { RestURL } from './rest_url';
import { StaffMember } from '../model/partner_staff';
import { Int64 } from '../util/integer';

/** Client for keel's `handler.MembershipHandler`; the partner is always the session's. */
@Injectable({ providedIn: 'root' })
export class PartnerStaffService extends BaseRestService {
  staff(): Observable<StaffMember[]> {
    return this.http.get<StaffMember[]>(this.url(RestURL.partnerStaffURL));
  }

  grantRole(userId: Int64, roleId: string): Observable<void> {
    return this.http.post<void>(this.url(RestURL.partnerGrantRoleURL), { userId, roleId });
  }

  revokeRole(userId: Int64, roleId: string): Observable<void> {
    return this.http.post<void>(this.url(RestURL.partnerRevokeRoleURL), { userId, roleId });
  }

  /** Ends the membership and revokes the sessions that could reach the partner. */
  end(userId: Int64, reason = ''): Observable<unknown> {
    return this.http.post(this.url(RestURL.partnerEndMembershipURL), { userId, reason });
  }

  /** keel mails a verified account a single-use link, and any other address a note to register first. */
  invite(email: string, roles: readonly string[]): Observable<void> {
    return this.http.post<void>(this.url(RestURL.partnerInviteURL), { email, roles });
  }

  /** Redeems the link's `token` and `invitation` query parameters for the signed-in account. */
  acceptInvite(token: string, invitation: string): Observable<void> {
    return this.http.post<void>(this.url(RestURL.partnerAcceptInviteURL), { token, invitation });
  }
}
