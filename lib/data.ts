// Shared mock data + types for the Sentinel Community Safety Network.
// This mirrors the Supabase/PostGIS schema we will wire up later:
// profiles (RBAC), incidents (PostGIS point), sos_alerts, patrols, alerts (municipal), tips.

export type Role = 'resident' | 'cpf_manager' | 'armed_response' | 'admin'

export const ROLE_LABELS: Record<Role, string> = {
  resident: 'Resident',
  cpf_manager: 'CPF Manager',
  armed_response: 'Armed Response',
  admin: 'Administrator',
}

// Neighborhood center used as the map anchor (a residential suburb grid).
export const HOME_CENTER = { lat: -26.1076, lng: 28.0567 } // Sandton-area coords

export type IncidentType =
  | 'suspicious'
  | 'break_in'
  | 'hazard'
  | 'vehicle'
  | 'medical'
  | 'noise'

export const INCIDENT_META: Record<
  IncidentType,
  { label: string; color: string; icon: string }
> = {
  suspicious: { label: 'Suspicious activity', color: 'var(--warning)', icon: 'eye' },
  break_in: { label: 'Break-in', color: 'var(--destructive)', icon: 'door-open' },
  hazard: { label: 'Hazard', color: 'var(--warning)', icon: 'triangle-alert' },
  vehicle: { label: 'Vehicle', color: 'var(--primary)', icon: 'car' },
  medical: { label: 'Medical', color: 'var(--destructive)', icon: 'heart-pulse' },
  noise: { label: 'Noise / nuisance', color: 'var(--muted-foreground)', icon: 'volume-2' },
}

export type IncidentStatus = 'pending' | 'dispatched' | 'resolved'

export interface Incident {
  id: string
  type: IncidentType
  title: string
  description: string
  lat: number
  lng: number
  distanceKm: number
  status: IncidentStatus
  reportedAt: string // ISO
  anonymous: boolean
  reporter?: string
  assignedUnit?: string
}

export interface SosAlert {
  id: string
  residentName: string
  type: 'Panic' | 'Medical' | 'Fire'
  address: string
  phone: string
  lat: number
  lng: number
  distanceKm: number
  triggeredAt: string
  status: 'active' | 'dispatched' | 'resolved'
  medical?: {
    conditions: string[]
    bloodType: string
    allergies: string[]
    medications: string[]
    emergencyContact: string
  }
  assignedUnit?: string
}

export interface Patrol {
  id: string
  memberName: string
  team: string
  status: 'active' | 'scheduled' | 'ended'
  startedAt: string
  endsAt?: string
  lat: number
  lng: number
  checkpoints: number
  route: { lat: number; lng: number }[]
}

export type AlertCategory = 'power' | 'water' | 'ward' | 'safety' | 'weather'

export const ALERT_META: Record<AlertCategory, { label: string; icon: string }> = {
  power: { label: 'Power', icon: 'zap' },
  water: { label: 'Water', icon: 'droplet' },
  ward: { label: 'Ward notice', icon: 'landmark' },
  safety: { label: 'Safety', icon: 'shield' },
  weather: { label: 'Weather', icon: 'cloud-lightning' },
}

export interface MunicipalAlert {
  id: string
  category: AlertCategory
  title: string
  body: string
  postedAt: string
  severity: 'info' | 'warning' | 'critical'
  area: string
}

function minsAgo(n: number) {
  return new Date(Date.now() - n * 60_000).toISOString()
}

// small helpers to scatter points around the center
function around(dLat: number, dLng: number) {
  return { lat: HOME_CENTER.lat + dLat, lng: HOME_CENTER.lng + dLng }
}

export const INCIDENTS: Incident[] = [
  {
    id: 'inc-1',
    type: 'break_in',
    title: 'Attempted break-in on Oak Avenue',
    description: 'Rear window forced open at #14. Nothing taken, occupants safe.',
    ...around(0.004, 0.006),
    distanceKm: 0.7,
    status: 'dispatched',
    reportedAt: minsAgo(22),
    anonymous: false,
    reporter: 'M. Naidoo',
    assignedUnit: 'Response Unit 2',
  },
  {
    id: 'inc-2',
    type: 'suspicious',
    title: 'Two people testing car doors',
    description: 'Reported walking down Birch Close checking parked vehicles.',
    ...around(-0.006, 0.004),
    distanceKm: 1.2,
    status: 'pending',
    reportedAt: minsAgo(8),
    anonymous: true,
  },
  {
    id: 'inc-3',
    type: 'hazard',
    title: 'Fallen power line',
    description: 'Cable down across the pavement near the park entrance.',
    ...around(0.009, -0.003),
    distanceKm: 1.9,
    status: 'pending',
    reportedAt: minsAgo(41),
    anonymous: false,
    reporter: 'City Power crew',
  },
  {
    id: 'inc-4',
    type: 'vehicle',
    title: 'Abandoned vehicle',
    description: 'White sedan parked 3 days, no plates.',
    ...around(-0.012, -0.008),
    distanceKm: 3.4,
    status: 'resolved',
    reportedAt: minsAgo(180),
    anonymous: true,
  },
  {
    id: 'inc-5',
    type: 'medical',
    title: 'Elderly resident fall assist',
    description: 'Neighbour requesting help, ambulance en route.',
    ...around(0.014, 0.012),
    distanceKm: 4.6,
    status: 'dispatched',
    reportedAt: minsAgo(12),
    anonymous: false,
    reporter: 'J. Botha',
    assignedUnit: 'EMS 7',
  },
  {
    id: 'inc-6',
    type: 'noise',
    title: 'Loud gathering after hours',
    description: 'Ongoing noise complaint, corner of Elm and 5th.',
    ...around(0.02, -0.015),
    distanceKm: 6.8,
    status: 'pending',
    reportedAt: minsAgo(63),
    anonymous: true,
  },
  {
    id: 'inc-7',
    type: 'suspicious',
    title: 'Drone hovering over gardens',
    description: 'Unmarked drone circling backyards on Maple Street.',
    ...around(-0.022, 0.018),
    distanceKm: 7.9,
    status: 'pending',
    reportedAt: minsAgo(95),
    anonymous: true,
  },
]

export const SOS_ALERTS: SosAlert[] = [
  {
    id: 'sos-1',
    residentName: 'Grace Kruger',
    type: 'Medical',
    address: '14 Oak Avenue, Ward 12',
    phone: '083 555 0192',
    ...around(0.003, -0.004),
    distanceKm: 0.5,
    triggeredAt: minsAgo(2),
    status: 'active',
    medical: {
      conditions: ['Type 2 diabetes', 'Hypertension'],
      bloodType: 'O+',
      allergies: ['Penicillin'],
      medications: ['Metformin', 'Amlodipine'],
      emergencyContact: 'Daughter — Lisa (082 555 1234)',
    },
  },
  {
    id: 'sos-2',
    residentName: 'Peter Mokoena',
    type: 'Panic',
    address: '208 Riverside Road, Ward 9',
    phone: '071 555 4471',
    ...around(-0.008, 0.01),
    distanceKm: 2.1,
    triggeredAt: minsAgo(6),
    status: 'dispatched',
    assignedUnit: 'Response Unit 1',
    medical: {
      conditions: ['Pacemaker'],
      bloodType: 'A-',
      allergies: [],
      medications: ['Warfarin'],
      emergencyContact: 'Son — Thabo (071 555 8899)',
    },
  },
]

export const PATROLS: Patrol[] = [
  {
    id: 'pat-1',
    memberName: 'David Chen',
    team: 'Watch Team Alpha',
    status: 'active',
    startedAt: minsAgo(48),
    endsAt: new Date(Date.now() + 72 * 60_000).toISOString(),
    ...around(0.006, 0.002),
    checkpoints: 4,
    route: [around(0.006, 0.002), around(0.008, 0.004), around(0.005, 0.007), around(0.002, 0.005)],
  },
  {
    id: 'pat-2',
    memberName: 'Fatima Patel',
    team: 'Watch Team Bravo',
    status: 'active',
    startedAt: minsAgo(15),
    endsAt: new Date(Date.now() + 105 * 60_000).toISOString(),
    ...around(-0.01, -0.006),
    checkpoints: 2,
    route: [around(-0.01, -0.006), around(-0.012, -0.004), around(-0.014, -0.002)],
  },
  {
    id: 'pat-3',
    memberName: 'Samuel Dube',
    team: 'Watch Team Alpha',
    status: 'scheduled',
    startedAt: new Date(Date.now() + 120 * 60_000).toISOString(),
    ...around(0.012, -0.01),
    checkpoints: 0,
    route: [],
  },
]

export const MUNICIPAL_ALERTS: MunicipalAlert[] = [
  {
    id: 'al-1',
    category: 'power',
    title: 'Load-shedding Stage 3 tonight',
    body: 'Scheduled outage 18:00–20:30 for Blocks 4–9. Charge devices and keep torches ready.',
    postedAt: minsAgo(35),
    severity: 'warning',
    area: 'Ward 12',
  },
  {
    id: 'al-2',
    category: 'water',
    title: 'Planned water maintenance',
    body: 'Supply interruption Thursday 09:00–14:00 while a main valve is replaced on Oak Avenue.',
    postedAt: minsAgo(140),
    severity: 'info',
    area: 'Oak Ave & surrounds',
  },
  {
    id: 'al-3',
    category: 'safety',
    title: 'Increased patrols this weekend',
    body: 'Following recent reports, armed response and CPF patrols are boosted Fri–Sun evenings.',
    postedAt: minsAgo(300),
    severity: 'info',
    area: 'Ward 12',
  },
  {
    id: 'al-4',
    category: 'weather',
    title: 'Severe thunderstorm warning',
    body: 'Heavy rain and hail expected from 16:00. Secure loose items and avoid low-lying roads.',
    postedAt: minsAgo(20),
    severity: 'critical',
    area: 'Regional',
  },
  {
    id: 'al-5',
    category: 'ward',
    title: 'Ward committee meeting',
    body: 'Monthly meeting at the community hall, Tuesday 18:30. Agenda: street lighting & CCTV.',
    postedAt: minsAgo(600),
    severity: 'info',
    area: 'Ward 12',
  },
]

export const RESPONSE_UNITS = [
  'Response Unit 1',
  'Response Unit 2',
  'Response Unit 3',
  'EMS 7',
  'CPF Foot Patrol A',
]

export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const future = diff < 0
  const abs = Math.abs(diff)
  const mins = Math.round(abs / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${future ? 'in ' : ''}${mins}m${future ? '' : ' ago'}`
  const hrs = Math.round(mins / 60)
  if (hrs < 24) return `${future ? 'in ' : ''}${hrs}h${future ? '' : ' ago'}`
  const days = Math.round(hrs / 24)
  return `${future ? 'in ' : ''}${days}d${future ? '' : ' ago'}`
}

export const CURRENT_USER = {
  name: 'Eleanor Adams',
  role: 'resident' as Role,
  address: '14 Oak Avenue, Ward 12',
  phone: '083 555 0192',
}
