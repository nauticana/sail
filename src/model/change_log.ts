import { Int64 } from '../util/integer';

/** One keel `table_change_log` row in Sail's generic REST field shape; data columns are redacted JSON. */
export interface TableChangeLog {
  Id:         Int64;
  TableName:  string;
  RecordKey:  string | null;
  /** `change_action` code. */
  Action:     'I' | 'U' | 'D' | 'A';
  ActionName: string | null;
  OldData:    string | null;
  NewData:    string | null;
  PartnerId:  Int64 | null;
  CreatedBy:  Int64 | null;
  RequestId:  string | null;
  CreatedAt:  string;
}

/** One column of a change: its value before and after. */
export interface ChangedValue {
  column: string;
  before: string;
  after:  string;
}
