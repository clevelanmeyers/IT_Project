'use client'

import L from 'leaflet'
import { useEffect, useRef } from 'react'
import {
  Circle,
  MapContainer,
  Marker,
  Polyline,
  Popup,
  TileLayer,
  useMap,
} from 'react-leaflet'
import { HOME_CENTER } from '@/lib/data'
import type { MapMarker } from '@/lib/markers'

function buildIcon(color: string, pulse?: boolean, kind?: string) {
  const isHome = kind === 'home'
  const size = kind === 'sos' ? 26 : 20
  const ring = pulse
    ? `<span style="position:absolute;inset:-8px;border-radius:9999px;background:${color};opacity:.35;animation:sos-ping 1.6s cubic-bezier(0,0,.2,1) infinite;"></span>`
    : ''
  const inner = isHome
    ? `<span style="width:12px;height:12px;border-radius:9999px;background:#fff;border:3px solid ${color};box-shadow:0 0 0 2px ${color}"></span>`
    : `<span style="width:${size - 8}px;height:${size - 8}px;border-radius:9999px;background:${color};box-shadow:0 0 0 3px rgba(255,255,255,.85),0 1px 4px rgba(0,0,0,.4)"></span>`
  return L.divIcon({
    className: '',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    html: `<span style="position:relative;display:flex;align-items:center;justify-content:center;width:${size}px;height:${size}px">${ring}${inner}</span>`,
  })
}

function Recenter({ center, radiusKm }: { center: [number, number]; radiusKm?: number }) {
  const map = useMap()
  useEffect(() => {
    if (radiusKm) {
      const bounds = L.latLng(center).toBounds(radiusKm * 2000)
      map.fitBounds(bounds, { padding: [30, 30] })
    } else {
      map.setView(center)
    }
    setTimeout(() => map.invalidateSize(), 100)
  }, [map, center, radiusKm])
  return null
}

export function SafetyMap({
  markers,
  radiusKm,
  center = [HOME_CENTER.lat, HOME_CENTER.lng],
  patrolRoutes = [],
  className,
}: {
  markers: MapMarker[]
  radiusKm?: number
  center?: [number, number]
  patrolRoutes?: { id: string; points: [number, number][]; color: string }[]
  className?: string
}) {
  const ref = useRef(null)

  return (
    <div className={className}>
      <MapContainer
        ref={ref}
        center={center}
        zoom={14}
        scrollWheelZoom
        zoomControl={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors &copy; CARTO"
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        <Recenter center={center} radiusKm={radiusKm} />

        {radiusKm ? (
          <Circle
            center={center}
            radius={radiusKm * 1000}
            pathOptions={{
              color: 'oklch(0.48 0.16 258)',
              fillColor: 'oklch(0.48 0.16 258)',
              fillOpacity: 0.06,
              weight: 1.5,
            }}
          />
        ) : null}

        {patrolRoutes.map((r) =>
          r.points.length > 1 ? (
            <Polyline
              key={r.id}
              positions={r.points}
              pathOptions={{ color: r.color, weight: 4, opacity: 0.7, dashArray: '2 8' }}
            />
          ) : null,
        )}

        {markers.map((m) => (
          <Marker
            key={m.id}
            position={[m.lat, m.lng]}
            icon={buildIcon(m.color, m.pulse, m.kind)}
          >
            <Popup>
              <span className="block text-sm font-bold text-neutral-900">{m.label}</span>
              {m.sublabel ? (
                <span className="block text-xs text-neutral-600">{m.sublabel}</span>
              ) : null}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
