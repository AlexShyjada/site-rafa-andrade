'use client';

import { useState } from 'react';
import { ticker } from '@/dados/site';
import estilos from './Ticker.module.css';

function Fita({ principal }) {
  return (
    <ul className={estilos.fita} aria-hidden={!principal}>
      {ticker.map((t) => (
        <li key={t.proposta}>
          <button
            type="button"
            className={estilos.item}
            tabIndex={principal ? undefined : -1}
            aria-haspopup="dialog"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent('abrir-proposta', { detail: { livro: t.livro, pagina: t.pagina } })
              )
            }
          >
            <b>{t.proposta}</b>
            <span>{t.tema}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function Ticker() {
  const [pausado, setPausado] = useState(false);

  return (
    <div className={estilos.faixa} role="region" aria-label="Algumas das propostas">
      <div className={`${estilos.janela} ${pausado ? estilos.pausado : ''}`}>
        <Fita principal />
        <Fita />
      </div>
      <button
        type="button"
        className={estilos.pausa}
        aria-label={pausado ? 'Continuar o movimento' : 'Pausar o movimento'}
        onClick={() => setPausado((p) => !p)}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={pausado ? 'M8 5l11 7-11 7z' : 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z'} />
        </svg>
      </button>
    </div>
  );
}
