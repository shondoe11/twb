import { readCombinedGeoJSON } from './dataFetchers';
import { geoJSONToLocations } from './locationProcessor';
import { ToiletLocation } from '../shared/types';

//^ moved out of remarks route so /pin/[id] pg shares same lookup instead of building 2nd copy

//& id -> location lookup built once per server instance - used to validate posted ids + stamp canonical name/address/region into supabase rows so dashboard data stays readable
let locationIndexPromise: Promise<Map<string, ToiletLocation>> | null = null;
export function getLocationIndex(): Promise<Map<string, ToiletLocation>> {
  if (!locationIndexPromise) {
    locationIndexPromise = readCombinedGeoJSON().then(geoData => {
      const index = new Map<string, ToiletLocation>();
      geoJSONToLocations(geoData).forEach(loc => index.set(loc.id, loc));
      return index;
    });
  }
  return locationIndexPromise;
}

export async function getLocationById(id: string): Promise<ToiletLocation | undefined> {
  return (await getLocationIndex()).get(id);
}
