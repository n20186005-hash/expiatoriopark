import { getLocale, getTranslations } from 'next-intl/server';

const copy = {
  "es": [
    "Consulta el pronóstico oficial para Guadalajara, Jalisco.",
    "Abrir el pronóstico del SMN"
  ],
  "en": [
    "Check Mexico’s official forecast for Guadalajara, Jalisco.",
    "Open the official SMN forecast"
  ],
  "zh": [
    "出发前可查看墨西哥国家气象局的哈利斯科州瓜达拉哈拉预报。",
    "查看墨西哥国家气象局预报"
  ]
} as const;

export default async function WeatherSection() {
  const locale = await getLocale();
  const t = await getTranslations('weather');
  const [intro, link] = copy[locale as keyof typeof copy] ?? copy.es;

  return (
    <section id="weather" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-6" style={{ background: 'var(--accent)' }} />
        <p className="mb-8 text-sm" style={{ color: 'var(--text-secondary)' }}>{intro}</p>
        <div className="rounded-xl p-6" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}>
          <a className="underline" href="https://smn.conagua.gob.mx/es/pronostico-del-tiempo-por-municipios">{link}</a>
        </div>
      </div>
    </section>
  );
}
