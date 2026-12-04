import { HttpClient, HttpEventType } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, filter, map } from 'rxjs';
import { SignedUpload, UploadProgress } from '../model/signed_upload';

/**
 * PUTs a file straight to a keel-signed storage URL. The URL is not keel's, so no
 * bearer token or envelope handling applies. Percent progress needs `withXhr()`.
 */
@Injectable({ providedIn: 'root' })
export class SignedUploadService {
  private readonly http = inject(HttpClient);

  upload(target: SignedUpload, file: Blob): Observable<UploadProgress> {
    return this.http.put(target.url, file, { headers: target.headers, observe: 'events', reportProgress: true, responseType: 'text' }).pipe(
      filter((e) => e.type === HttpEventType.UploadProgress || e.type === HttpEventType.Response),
      map((e) => e.type === HttpEventType.UploadProgress
        ? { loaded: e.loaded, total: e.total ?? null, done: false }
        : { loaded: file.size, total: file.size, done: true }),
    );
  }
}
