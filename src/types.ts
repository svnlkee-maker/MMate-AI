export type Lang = 'lo' | 'en' | 'zh';

export type RouteId = 'analyzer' | 'export' | 'deep-dive' | 'legal-tax' | 'login' | 'profile';

export type SectorId = 'agri' | 'energy' | 'logi' | 'hotel';
export type LocationId = 'vte' | 'sez' | 'lpb';
export type OwnershipId = 'fdi' | 'jv' | 'local';

export type ExportProductId = 'cof' | 'rice' | 'wood' | 'craft';
export type ExportDestId = 'th' | 'cn' | 'vn' | 'eu';

export type EntityTypeId = 'fdi' | 'jv' | 'sez';
export type ZoneId = 'z2' | 'z1' | 'sez';
export type LegalSectorFilterId = 'all' | SectorId;

export type PaymentMethodId = 'bcel' | 'card' | 'bank';

export interface TrilingualText {
  lo: string;
  en: string;
  zh: string;
}

export interface AnalysisState {
  proj: string;
  sec: SectorId;
  loc: LocationId;
  cap: number;
  own: OwnershipId;
  sc: number;
}

export interface UserState {
  name: string;
  email: string;
  phone: string;
  role: 'foreign' | 'local' | 'sez';
  comp: string;
  prov: 'vte' | 'lpb' | 'svk' | 'cps';
  unlocked: boolean;
  signedIn: boolean;
}

export interface Invoice {
  id: string;
  item: TrilingualText;
  method: string;
  amt: string;
}

export interface ChatMessage {
  me?: boolean;
  t: string;
}

export interface PartnerInfo {
  n: string;
  k: TrilingualText;
  st: number;
  c: number;
}

export interface LegalDocItem {
  id: string;
  for: EntityTypeId[];
  sec: LegalSectorFilterId;
  ag: TrilingualText;
  t: TrilingualText;
  d: TrilingualText;
  meta: TrilingualText;
  fields: {
    lo: string[];
    en: string[];
    zh: string[];
  };
}

export interface LawTopicItem {
  ic: 'trending_up' | 'corporate_fare' | 'account_balance' | 'groups' | 'landscape' | 'local_shipping' | 'eco' | 'forest' | 'bolt' | 'water_drop' | 'hotel' | 'temple_buddhist' | 'warehouse';
  t: TrilingualText;
  s: TrilingualText;
  tag: TrilingualText;
  isSec?: boolean;
}
