import type { FreeTransportRow, ReportDateFilter } from '../types';
import { apiRequest } from './client';

interface ApiFreeTransportRow {
  driver?: string | null;
  vehicle?: string | null;
  licensePlate?: string | null;
  city?: string | null;
  availableSince?: string | null;
}

export async function fetchFreeTransportReport(
  _filter: ReportDateFilter,
): Promise<FreeTransportRow[]> {
  const rows = await apiRequest<ApiFreeTransportRow[]>('/reports/coordinator/free-transport');
  return (rows ?? []).map((row) => ({
    driver: row.driver?.trim() || '—',
    vehicle: row.vehicle?.trim() || '—',
    licensePlate: row.licensePlate?.trim() || '—',
    city: row.city?.trim() || '—',
    availableSince: row.availableSince?.trim() || '—',
  }));
}
