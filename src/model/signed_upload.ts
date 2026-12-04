/** keel `storage.SignedUpload`: a create-only PUT URL and the headers it was signed with. */
export interface SignedUpload {
  url:       string;
  headers:   Record<string, string>;
  expiresAt: string;
}

/** Bytes sent so far; `total` is null while the browser cannot measure it, `done` on the stored response. */
export interface UploadProgress {
  loaded: number;
  total:  number | null;
  done:   boolean;
}
