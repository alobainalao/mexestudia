import { useState } from 'react';
import { PUEBLOS_MAGICOS } from '../data/pueblosMagicos.js';
import { LUGARES } from '../data/lugares.js';
import { useNav } from '../context/NavContext.jsx';
import FilterBar from '../components/FilterBar.jsx';
import RawHtml from '../components/RawHtml.jsx';
import { REGION_COLORS } from '../constants/maps.js';
import { PUEBLOS_INFO } from '../data/staticHtml.js';

const FILTERS = [
  { value: 'all', label: 'Todos' },
  { value: 'norte', label: 'Norte' },
  { value: 'centro', label: 'Centro' },
  { value: 'sur', label: 'Sur' },
  { value: 'sureste', label: 'Sureste' },
];

const slug = (s) => s.toLowerCase().replace(/[áéíóúü]/g, (c) => ({ á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ü: 'u' }[c] || c)).replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '');

export default function PueblosMagicos() {
  const { search, focusLugar } = useNav();
  const [region, setRegion] = useState('all');

  const term = search.toLowerCase();
  const list = PUEBLOS_MAGICOS.filter((p) => {
    const mr = region === 'all' || p.region === region;
    const ms = !term || p.nombre.toLowerCase().includes(term) || p.estado.toLowerCase().includes(term) || p.conocido.toLowerCase().includes(term);
    return mr && ms;
  });

  return (
    <div id="sec-pueblos-magicos" className="section active">
      <div className="sec-title">Pueblos Mágicos de México</div>
      <div className="sec-sub">Programa de SECTUR — 177 pueblos designados por su historia, cultura y tradiciones únicas</div>
      <div className="table-wrap">
        <div className="table-top">
          <h3>✨ Principales Pueblos Mágicos</h3>
          <FilterBar options={FILTERS} value={region} onChange={setRegion} />
        </div>
        <div className="tscroll">
          <table id="tbl-pm">
            <thead>
              <tr><th>Pueblo Mágico</th><th>Estado</th><th>Región</th><th>Famoso por…</th><th>Año Designación</th><th>Ver mapa</th></tr>
            </thead>
            <tbody id="pm-body">
              {list.map((p) => {
                const lugar = LUGARES.find((l) => l.nombre.toLowerCase().includes(p.nombre.split(' ')[0].toLowerCase()));
                return (
                  <tr key={p.nombre} data-id={`pm-${slug(p.nombre)}`}>
                    <td><strong>{p.nombre}</strong></td>
                    <td>{p.estado}</td>
                    <td><span className="badge" style={{ background: REGION_COLORS[p.region] || '#555', color: '#fff', padding: '2px 8px', borderRadius: 10, fontSize: '0.78em' }}>{p.region.charAt(0).toUpperCase() + p.region.slice(1)}</span></td>
                    <td style={{ fontSize: '0.85em' }}>{p.conocido}</td>
                    <td style={{ textAlign: 'center' }}>{p.año}</td>
                    <td style={{ textAlign: 'center' }}>{lugar ? <span className="lnk" onClick={() => focusLugar(lugar.id)}>🗺 Ver</span> : <span style={{ color: '#555' }}>—</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <RawHtml html={PUEBLOS_INFO} />
    </div>
  );
}
