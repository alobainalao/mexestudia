import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { LUGARES } from '../data/lugares.js';
import { MARKER_COLORS } from '../constants/maps.js';
import { useNav } from '../context/NavContext.jsx';

function svgIcon(color) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="36" viewBox="0 0 28 36"><path d="M14 0C6.27 0 0 6.27 0 14c0 10.5 14 22 14 22S28 24.5 28 14C28 6.27 21.73 0 14 0z" fill="${color}"/><circle cx="14" cy="14" r="6" fill="white"/></svg>`;
  return L.divIcon({ html: svg, className: '', iconSize: [28, 36], iconAnchor: [14, 36], popupAnchor: [0, -36] });
}

// tipo / estado: filtros activos (compartidos con la tabla de Lugares)
export default function MapaLugares({ tipo, estado }) {
  const { navigate, focusTarget } = useNav();
  const mapRef = useRef(null);
  const markersRef = useRef([]); // [{marker, tipo, estado, id}]
  const navRef = useRef(navigate);
  navRef.current = navigate;

  // init una vez
  useEffect(() => {
    const map = L.map('mapa').setView([23.5, -102.0], 5);
    mapRef.current = map;
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    LUGARES.forEach((l) => {
      const color = MARKER_COLORS[l.tipo] || '#999';
      const marker = L.marker([l.lat, l.lng], { icon: svgIcon(color) }).addTo(map);
      // popup con botón "Ver en tabla" que navega vía React
      const div = document.createElement('div');
      div.innerHTML = `<strong>${l.nombre}</strong><br><small>${l.estado} · ${l.tipo}</small><br><small>${l.desc.slice(0, 120)}…</small><br><br>`;
      const btn = document.createElement('span');
      btn.className = 'lnk';
      btn.textContent = 'Ver en tabla ↗';
      btn.style.color = '#006847';
      btn.style.borderBottom = '1px dashed #006847';
      btn.addEventListener('click', () => {
        map.closePopup();
        navRef.current('lugares', l.id);
      });
      div.appendChild(btn);
      marker.bindPopup(div);
      markersRef.current.push({ marker, tipo: l.tipo, estado: l.estado, id: l.id });
    });

    setTimeout(() => map.invalidateSize(), 200);
    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = [];
    };
  }, []);

  // aplicar filtros tipo/estado a la visibilidad de marcadores
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markersRef.current.forEach(({ marker, tipo: mt, estado: me }) => {
      const okT = tipo === 'all' || mt === tipo;
      const okE = estado === 'all' || me === estado;
      if (okT && okE) {
        if (!map.hasLayer(marker)) marker.addTo(map);
      } else if (map.hasLayer(marker)) {
        map.removeLayer(marker);
      }
    });
  }, [tipo, estado]);

  // centrar en un lugar concreto (focusLugar / goToMap)
  useEffect(() => {
    if (!focusTarget) return;
    const map = mapRef.current;
    if (!map) return;
    const entry = markersRef.current.find((m) => m.id === focusTarget.id);
    if (!entry) return;
    const l = LUGARES.find((x) => x.id === focusTarget.id);
    map.setView([l.lat, l.lng], 13);
    setTimeout(() => entry.marker.openPopup(), 300);
  }, [focusTarget]);

  return <div id="mapa" style={{ height: 460, borderRadius: '0 0 10px 10px' }} />;
}
