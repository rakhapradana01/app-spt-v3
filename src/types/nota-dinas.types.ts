import type { UserRole } from './auth.types';
import type { DocumentStatus } from './dashboard.types';

export type NotaDinasStatus = DocumentStatus;

export type NotaDinasUnit =
  | 'Bidang Anggaran'
  | 'Bidang Perbendaharaan'
  | 'Bidang Akuntansi'
  | 'Bidang Aset Daerah'
  | 'Sekretariat';

export interface NotaDinasDto {
  id: string;
  documentNumber: string;
  subject: string;
  unit: NotaDinasUnit;
  applicantName: string;
  applicantNip: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  participantCount: number;
  estimatedCost: number;
  status: NotaDinasStatus;
  linkedSptNumber?: string;
  notes: string;
  ownerId: string;
}

export interface NotaDinasQueryParams {
  role: UserRole;
  userId: string;
  statusFilter: 'ALL' | NotaDinasStatus;
  unitFilter: 'ALL' | NotaDinasUnit;
  searchQuery: string;
}

export interface NotaDinasSummaryDto {
  total: number;
  pendingApproval: number;
  verified: number;
  approved: number;
}
