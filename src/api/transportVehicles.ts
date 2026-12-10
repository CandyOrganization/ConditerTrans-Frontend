import { apiRequest } from './client';

export interface TransportVehicleListItem {
  id: string;
  registrationNumber: string;
  capacity: number | null;
  employeeId: string;
  driverName: string;
  brandName: string;
  modelName: string;
  displayName: string;
  isAvailable: boolean;
}

interface ApiTransportVehicle {
  id?: string | null;
  registrationNumber?: string | null;
  capacity?: number | null;
  employeeId?: string | null;
  driverName?: string | null;
  brandName?: string | null;
  modelName?: string | null;
  displayName?: string | null;
  isAvailable?: boolean | null;
}

function mapVehicle(item: ApiTransportVehicle): TransportVehicleListItem {
  const brandName = item.brandName?.trim() ?? '';
  const modelName = item.modelName?.trim() ?? '';
  const registrationNumber = item.registrationNumber?.trim() ?? '';
  const displayName =
    item.displayName?.trim() ||
    [brandName, modelName].filter(Boolean).join(' ') ||
    registrationNumber;

  return {
    id: item.id ?? '',
    registrationNumber,
    capacity: item.capacity ?? null,
    employeeId: item.employeeId ?? '',
    driverName: item.driverName?.trim() || '—',
    brandName,
    modelName,
    displayName,
    isAvailable: item.isAvailable ?? true,
  };
}

export async function fetchAvailableTransportVehicles(
  driverId?: string,
): Promise<TransportVehicleListItem[]> {
  const query = driverId ? `?driverId=${encodeURIComponent(driverId)}` : '';
  const items = await apiRequest<ApiTransportVehicle[]>(`/transport-vehicles/available${query}`);
  return (items ?? []).map(mapVehicle).filter((vehicle) => vehicle.id);
}
