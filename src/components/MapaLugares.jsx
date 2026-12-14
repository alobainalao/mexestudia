import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { LUGARES } from '../data/lugares.js';
import { catColor, catLabel, splitEstados } from '../constants/catalog.js';
import { useNav } from '../context/NavContext.jsx';

function pin(color, active = false) {
  const s = active ? 1.25 : 1;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${24 * s}" height="${32 * s}" viewBox="0 0 24 32" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20C24 5.4 18.6 0 12 0z" fill="${color}" stroke="#fff" stroke-width="1.5"/><circle cx="12" cy="12" r="4.5" fill="#fff"/></svg>`;
  return L.divIcon({ html: svg, className: 'pin', iconSize: [24 * s, 32 * s], iconAnchor: [12 * s, 32 * s], tooltipAnchor: [0, -28 * s] });
}

// Mapa de Lugares. tipo / estado: filtros activos de la lista.
export default function MapaLugares({ tipo, estado }) {
  const { section, id, navigate } = useNav();
  const elRef = useRef(null);
  const mapRef = useRef(null);
  const markers = useRef(new Map()); // id → {marker, lugar}
  const activeRef = useRef(null);
  const navRef = useRef(navigate);
  navRef.current = navigate;

  useEffect(() => {
    const map = L.map(elRef.current, { scrollWheelZoom: false, zoomControl: true, zoomSnap: 0.25 });
    // todo el territorio a la vista, sea cual sea el tamaño del mapa
    map.fitBounds([[14.4, -117.3], [32.7, -86.6]], { padding: [8, 8] });
    mapRef.current = map;
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 18,
    }).addTo(map);
    map.on('focus', () => map.scrollWheelZoom.enable());
    map.on('blur', () => map.scrollWheelZoom.disable());

    LUGARES.forEach((l) => {
      const marker = L.marker([l.lat, l.lng], { icon: pin(catColor(l.tipo)), title: l.nombre, keyboard: true, riseOnHover: true })
        .bindTooltip(`<strong>${l.nombre}</strong><br><span>${l.estado} · ${catLabel(l.tipo)}</span>`, { direction: 'top' })
        .on('click', () => navRef.current('lugares', l.id))
        .addTo(map);
      markers.current.set(l.id, { marker, lugar: l });
    });

    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(elRef.current);
    return () => {
      ro.disconnect();
      map.remove();
      mapRef.current = null;
      markers.current.clear();
    };
  }, []);

  // Filtros de tipo y estado
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markers.current.forEach(({ marker, lugar }) => {
      const ok = (tipo === 'all' || lugar.tipo === tipo) && (estado === 'all' || splitEstados(lugar.estado).includes(estado));
      if (ok && !map.hasLayer(marker)) marker.addTo(map);
      if (!ok && map.hasLayer(marker)) map.removeLayer(marker);
    });
  }, [tipo, estado]);

  // Ficha abierta → centrar y destacar su marcador
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const prev = activeRef.current && markers.current.get(activeRef.current);
    if (prev) prev.marker.setIcon(pin(catColor(prev.lugar.tipo))).setZIndexOffset(0);
    activeRef.current = null;
    if (section !== 'lugares' || !id) return;
    const center = (targetId) => {
      const entry = markers.current.get(targetId);
      if (!entry) return;
      const { marker, lugar } = entry;
      if (!map.hasLayer(marker)) marker.addTo(map);
      marker.setIcon(pin(catColor(lugar.tipo), true)).setZIndexOffset(1000);
      activeRef.current = targetId;
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      map.invalidateSize();
      if (reduce) map.setView([lugar.lat, lugar.lng], Math.max(map.getZoom(), 8));
      else map.flyTo([lugar.lat, lugar.lng], Math.max(map.getZoom(), 8), { duration: 0.8 });
      setTimeout(() => marker.openTooltip(), reduce ? 0 : 850);
    };
    const t = setTimeout(() => center(id), 120);
    const onCenter = (e) => center(e.detail);
    window.addEventListener('mexestudia:centrar-lugar', onCenter);
    return () => {
      clearTimeout(t);
      window.removeEventListener('mexestudia:centrar-lugar', onCenter);
    };
  }, [section, id]);

  return <div ref={elRef} className="mapa" role="region" aria-label="Mapa de lugares de México" />;
}
