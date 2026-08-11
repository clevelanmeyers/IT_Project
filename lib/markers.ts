// Pure marker-shaping helpers. Kept free of Leaflet so they can be imported
// into Server Components / client components without pulling `window` into SSR.
import {
  HOME_CENTER,
  INCIDENT_META,
  type Incident,
  type Patrol,
  type SosAlert,
} from '@/lib/data'

export interface MapMarker {
  id: string
  lat: number
  lng: number
  kind: 'incident' | 'sos' | 'patrol' | 'home'
  color: string
  label: string
  sublabel?: string
  pulse?: boolean
}

export function incidentMarkers(incidents: Incident[]): MapMarker[] {
  return incidents.map((i) => ({
    id: i.id,
    lat: i.lat,
    lng: i.lng,
    kind: 'incident',
    color: INCIDENT_META[i.type].color,
    label: i.title,
    sublabel: `${INCIDENT_META[i.type].label} · ${i.distanceKm} km`,
    pulse: i.status === 'pending',
  }))
}

export function sosMarkers(alerts: SosAlert[]): MapMarker[] {
  return alerts.map((a) => ({
    id: a.id,
    lat: a.lat,
    lng: a.lng,
    kind: 'sos',
    color: 'oklch(0.55 0.24 27)',
    label: `SOS — ${a.residentName}`,
    sublabel: a.assignedUnit ? `Assigned: ${a.assignedUnit}` : 'Unassigned',
    pulse: a.status === 'active',
  }))
}

export function patrolMarkers(patrols: Patrol[]): MapMarker[] {
  return patrols
    .filter((p) => p.status === 'active')
    .map((p) => ({
      id: p.id,
      lat: p.lat,
      lng: p.lng,
      kind: 'patrol',
      color: 'oklch(0.6 0.14 155)',
      label: `${p.memberName}`,
      sublabel: `${p.team} · on patrol`,
    }))
}

export function commandMarkers(
  incidents: Incident[],
  alerts: SosAlert[],
  patrols: Patrol[],
): MapMarker[] {
  return [
    ...sosMarkers(alerts),
    ...incidentMarkers(incidents),
    ...patrolMarkers(patrols),
  ]
}

export const homeMarker: MapMarker = {
  id: 'home',
  lat: HOME_CENTER.lat,
  lng: HOME_CENTER.lng,
  kind: 'home',
  color: 'oklch(0.48 0.16 258)',
  label: 'Your location',
}
