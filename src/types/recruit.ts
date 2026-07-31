export interface Recruit {
  id: string;
  name: string;
  reg_number: string;
  email: string;
  phone: string;
  domains: string[];
  skills: string[];
  why_join: string;
  why_you: string;
  projects: string;
  submitted_at: string;
}

export type SortDirection = 'asc' | 'desc';

export type SortColumn =
  | 'name'
  | 'reg_number'
  | 'email'
  | 'phone'
  | 'domains'
  | 'skills'
  | 'submitted_at';

export interface SortState {
  column: SortColumn;
  direction: SortDirection;
}
