import { Int64 } from '../util/integer';

/** keel `user.StaffMember`: a current member of the session partner with the partner-scoped roles held. */
export interface StaffMember {
  userId: Int64;
  name:   string;
  email:  string;
  roles:  string[];
}

/** A partner-scoped role the app offers, with its display caption. */
export interface StaffRole {
  id:      string;
  caption: string;
}
