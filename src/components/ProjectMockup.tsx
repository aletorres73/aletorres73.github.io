import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

interface ProjectMockupProps {
  slug: string
  compact?: boolean
}

/**
 * Vistas previas interactivas en estética Dark Technical Precision (datos de muestra).
 * Se muestran automáticamente mientras el proyecto no tenga capturas reales en src/data/media.ts.
 */
export function ProjectMockup({ slug, compact = false }: ProjectMockupProps) {
  const { lang } = useLanguage()
  const [tab, setTab] = useState<number>(0)

  if (slug === 'wholesale-suite') {
    const isDesktop = !compact && tab === 1
    return (
      <div
        data-ui="mockup-wholesale"
        className="flex h-full w-full flex-col justify-between bg-[var(--color-surface-subtle)] p-4 sm:p-6"
      >
        {!compact && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-sm border border-[var(--color-line)] bg-[var(--color-ground)] p-0.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setTab(0)}
                className={`cursor-pointer rounded-[2px] px-2.5 py-1 transition-colors ${
                  tab === 0
                    ? 'bg-[var(--color-accent)] font-semibold text-[var(--color-accent-ink)]'
                    : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                }`}
              >
                {lang === 'es' ? 'Android · Vendedores' : 'Android · Field Reps'}
              </button>
              <button
                type="button"
                onClick={() => setTab(1)}
                className={`cursor-pointer rounded-[2px] px-2.5 py-1 transition-colors ${
                  tab === 1
                    ? 'bg-[var(--color-accent)] font-semibold text-[var(--color-accent-ink)]'
                    : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                }`}
              >
                {lang === 'es' ? 'Desktop KMP · Fábrica' : 'Desktop KMP · Factory'}
              </button>
            </div>
            <span className="font-mono text-[10px] text-[var(--color-signal)]">
              {lang === 'es' ? 'Sync en tiempo real' : 'Live sync'}
            </span>
          </div>
        )}

        {isDesktop ? (
          <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-sm border border-[var(--color-line-strong)] bg-[var(--color-surface)]">
            <div className="flex items-center justify-between border-b border-[var(--color-line)] bg-[var(--color-ground)] px-4 py-2 text-[11px]">
              <span className="font-medium text-[var(--color-ink)]">
                {lang === 'es' ? 'Consola Fábrica · Apache POI Excel' : 'Factory Console · Apache POI Excel'}
              </span>
              <span className="rounded-sm bg-[var(--color-signal-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-signal)]">
                {lang === 'es' ? 'Excel importado' : 'Sheet synced'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 p-4 text-xs">
              <div className="rounded-sm border border-[var(--color-line)] bg-[var(--color-ground)] p-3">
                <p className="text-[10px] text-[var(--color-ink-muted)]">
                  {lang === 'es' ? 'SKUs actualizados' : 'SKUs synced'}
                </p>
                <p className="mt-1 font-mono text-lg font-semibold text-[var(--color-ink)] tabular-nums">148</p>
              </div>
              <div className="rounded-sm border border-[var(--color-line)] bg-[var(--color-ground)] p-3">
                <p className="text-[10px] text-[var(--color-ink-muted)]">
                  {lang === 'es' ? 'Pedidos pendientes' : 'Pending orders'}
                </p>
                <p className="mt-1 font-mono text-lg font-semibold text-[var(--color-accent)] tabular-nums">12</p>
              </div>
              <div className="rounded-sm border border-[var(--color-line)] bg-[var(--color-ground)] p-3">
                <p className="text-[10px] text-[var(--color-ink-muted)]">
                  {lang === 'es' ? 'En producción' : 'In production'}
                </p>
                <p className="mt-1 font-mono text-lg font-semibold text-[var(--color-ink)] tabular-nums">640 u.</p>
              </div>
            </div>
            <div className="border-t border-[var(--color-line)] px-4 py-3">
              <div className="grid grid-cols-5 border-b border-[var(--color-line)] pb-1.5 font-mono text-[10px] text-[var(--color-ink-muted)]">
                <span>{lang === 'es' ? 'Modelo' : 'Model'}</span>
                <span>{lang === 'es' ? 'Color' : 'Color'}</span>
                <span>{lang === 'es' ? 'Curva' : 'Run'}</span>
                <span>{lang === 'es' ? 'Estado' : 'Status'}</span>
                <span className="text-right">Disp.</span>
              </div>
              {[
                ['ART-402', 'Arena', '36–41', lang === 'es' ? 'En proceso' : 'In progress', '84'],
                ['ART-418', 'Negro', '35–40', lang === 'es' ? 'Listo' : 'Ready', '126'],
                ['ART-509', 'Oliva', '38–44', lang === 'es' ? 'Despacho' : 'Dispatch', '42'],
              ].map((row) => (
                <div
                  key={row[0]}
                  className="grid grid-cols-5 border-b border-[var(--color-line)]/50 py-2 text-[11px] last:border-0"
                >
                  <span className="font-mono font-medium text-[var(--color-ink)]">{row[0]}</span>
                  <span className="text-[var(--color-ink-secondary)]">{row[1]}</span>
                  <span className="font-mono text-[var(--color-ink-muted)]">{row[2]}</span>
                  <span className="text-[var(--color-signal)]">{row[3]}</span>
                  <span className="text-right font-mono font-medium text-[var(--color-ink)] tabular-nums">
                    {row[4]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-5">
            <div className="rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-4 sm:col-span-3">
              <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-2.5">
                <div>
                  <p className="font-mono text-[10px] text-[var(--color-ink-muted)]">
                    {lang === 'es' ? 'Temporada Otoño' : 'Autumn Collection'}
                  </p>
                  <p className="text-xs font-semibold text-[var(--color-ink)]">
                    {lang === 'es' ? 'Bota Urbana Cuero' : 'Urban Leather Boot'}
                  </p>
                </div>
                <span className="rounded-sm bg-[var(--color-accent-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-accent)]">
                  {lang === 'es' ? 'Catálogo PDF' : 'PDF Catalog'}
                </span>
              </div>
              <p className="mt-2.5 text-[10px] text-[var(--color-ink-muted)]">
                {lang === 'es' ? 'Stock vivo por curva de talles (Negro)' : 'Live size-run stock (Black)'}
              </p>
              <div className="mt-2 grid grid-cols-6 gap-1 text-center font-mono text-[10px] tabular-nums">
                {[
                  ['36', '12'],
                  ['37', '18'],
                  ['38', '24'],
                  ['39', '16'],
                  ['40', '9'],
                  ['41', '5'],
                ].map(([size, qty]) => (
                  <div
                    key={size}
                    className="rounded-sm border border-[var(--color-line)] bg-[var(--color-ground)] py-1.5"
                  >
                    <div className="text-[9px] text-[var(--color-ink-muted)]">T{size}</div>
                    <div className="font-semibold text-[var(--color-ink)]">{qty}</div>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between text-[10px] text-[var(--color-ink-secondary)]">
                <span>{lang === 'es' ? 'Producción: +60' : 'Production: +60'}</span>
                <span>{lang === 'es' ? 'A despachar: 24' : 'Dispatch: 24'}</span>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-4 sm:col-span-2">
              <div>
                <p className="font-mono text-[10px] text-[var(--color-ink-muted)]">
                  {lang === 'es' ? 'PEDIDO #1084' : 'ORDER #1084'}
                </p>
                <p className="mt-1 text-xs font-semibold text-[var(--color-ink)]">
                  {lang === 'es' ? 'Distribuidora Sur' : 'South Retail Group'}
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--color-ink-secondary)]">
                  {lang === 'es' ? '3 curvas · 36 pares' : '3 size runs · 36 pairs'}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[var(--color-line)] pt-2.5">
                <span className="rounded-sm bg-[var(--color-signal-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-signal)]">
                  {lang === 'es' ? 'En proceso' : 'In progress'}
                </span>
                <span className="font-mono text-[10px] text-[var(--color-ink-muted)]">
                  Apache POI
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  if (slug === 'documed') {
    const modes =
      lang === 'es'
        ? [
            { label: 'Podología', entity: 'Paciente', record: 'Historia clínica', sample: 'Elena M. · Control mensual' },
            { label: 'Estética', entity: 'Cliente', record: 'Ficha técnica', sample: 'Sofía R. · Sesión #3' },
            { label: 'Veterinaria', entity: 'Mascota', record: 'Ficha clínica', sample: 'Rocco · Control anual' },
          ]
        : [
            { label: 'Podiatry', entity: 'Patient', record: 'Clinical record', sample: 'Elena M. · Monthly checkup' },
            { label: 'Aesthetics', entity: 'Client', record: 'Treatment sheet', sample: 'Sofia R. · Session #3' },
            { label: 'Veterinary', entity: 'Pet', record: 'Vet record', sample: 'Rocco · Annual checkup' },
          ]
    const current = modes[tab % modes.length]

    return (
      <div
        data-ui="mockup-documed"
        className="flex h-full w-full flex-col justify-between bg-[var(--color-surface-subtle)] p-4 sm:p-6"
      >
        {!compact && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-sm border border-[var(--color-line)] bg-[var(--color-ground)] p-0.5 font-mono text-[11px]">
              {modes.map((m, idx) => (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => setTab(idx)}
                  className={`cursor-pointer rounded-[2px] px-2.5 py-1 transition-colors ${
                    tab === idx
                      ? 'bg-[var(--color-accent)] font-semibold text-[var(--color-accent-ink)]'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <span className="text-[11px] text-[var(--color-ink-muted)]">
              {lang === 'es' ? 'Seleccionar rubro' : 'Switch industry'}
            </span>
          </div>
        )}

        <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-[var(--color-accent)]">
                {current.entity} · {current.record}
              </span>
              <span className="font-mono text-[10px] text-[var(--color-ink-muted)] tabular-nums">15:30</span>
            </div>
            <p className="mt-1.5 text-xs font-semibold text-[var(--color-ink)]">{current.sample}</p>
            <div className="mt-3 space-y-1.5 text-[11px]">
              <div className="flex items-center justify-between rounded-sm bg-[var(--color-ground)] px-2.5 py-1.5 text-[var(--color-ink-secondary)]">
                <span>{lang === 'es' ? 'Evolución + 2 fotos cloud' : 'Progress log + 2 cloud photos'}</span>
                <span className="font-mono text-[10px] text-[var(--color-ink-muted)]">Storage</span>
              </div>
              <div className="flex items-center justify-between rounded-sm bg-[var(--color-signal-soft)] px-2.5 py-1.5 text-[var(--color-signal)]">
                <span>{lang === 'es' ? 'Recordatorio WhatsApp' : 'WhatsApp reminder'}</span>
                <span className="font-mono text-[10px]">{lang === 'es' ? '1 toque' : '1 tap'}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-4">
            <div>
              <p className="font-mono text-[10px] text-[var(--color-ink-muted)]">
                {lang === 'es' ? 'Cuenta corriente' : 'Client ledger'}
              </p>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-[11px] text-[var(--color-ink-secondary)]">
                  {lang === 'es' ? 'Saldo pendiente' : 'Balance due'}
                </span>
                <span className="font-mono text-sm font-semibold text-[var(--color-ink)] tabular-nums">
                  $ 0,00
                </span>
              </div>
              <div className="mt-2 space-y-1 border-t border-[var(--color-line)] pt-2 font-mono text-[10px] text-[var(--color-ink-muted)] tabular-nums">
                <div className="flex justify-between">
                  <span>{lang === 'es' ? 'Sesión 12/11' : 'Visit 11/12'}</span>
                  <span>+$ 25.000</span>
                </div>
                <div className="flex justify-between text-[var(--color-signal)]">
                  <span>{lang === 'es' ? 'Pago transf.' : 'Paid'}</span>
                  <span>-$ 25.000</span>
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-[var(--color-line)] pt-2 text-[10px]">
              <span className="text-[var(--color-ink-muted)]">Cloud Functions</span>
              <span className="font-mono font-medium text-[var(--color-signal)]">MercadoPago SDK ✓</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (slug === 'retail-pos') {
    return (
      <div
        data-ui="mockup-pos"
        className="flex h-full w-full flex-col justify-between bg-[var(--color-surface-subtle)] p-4 sm:p-6"
      >
        <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-5">
          <div className="rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-4 sm:col-span-3">
            <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-2">
              <span className="text-[11px] font-medium text-[var(--color-ink)]">
                {lang === 'es' ? 'FeliApp POS · Mostrador' : 'FeliApp POS · Counter'}
              </span>
              <span className="rounded-sm bg-[var(--color-signal-soft)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-signal)]">
                Offline-First
              </span>
            </div>
            <div className="mt-2.5 space-y-1.5 text-[11px]">
              {[
                ['2 × Alimento Premium 3kg', '$ 19.600'],
                ['1.45 kg · Suelto Selección', '$ 6.525'],
                ['Combo x3 Accesorios', '$ 8.400'],
              ].map(([item, price]) => (
                <div
                  key={item}
                  className="flex items-center justify-between border-b border-[var(--color-line)]/50 pb-1.5 last:border-0"
                >
                  <span className="truncate pr-2 text-[var(--color-ink-secondary)]">{item}</span>
                  <span className="font-mono font-medium text-[var(--color-ink)] tabular-nums">{price}</span>
                </div>
              ))}
            </div>
            <div className="mt-2.5 flex items-center justify-between border-t border-[var(--color-line)] pt-2">
              <span className="text-[10px] text-[var(--color-ink-muted)]">
                {lang === 'es' ? 'Lector + atajos' : 'Scanner + keys'}
              </span>
              <span className="font-mono text-xs font-semibold text-[var(--color-accent)] tabular-nums">
                TOTAL $ 34.525
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-4 sm:col-span-2">
            <div>
              <p className="font-mono text-[10px] text-[var(--color-ink-muted)]">
                {lang === 'es' ? 'Prioridad reposición' : 'Restock priority'}
              </p>
              <div className="mt-3 flex h-16 items-end gap-1.5">
                {[88, 72, 58, 40, 28, 18].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-[2px] bg-[var(--color-surface-raised)]"
                    style={{ height: `${h}%` }}
                  >
                    {i < 2 && <div className="h-full w-full rounded-t-[2px] bg-[var(--color-accent)]" />}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 space-y-1 border-t border-[var(--color-line)] pt-2 text-[10px]">
              <div className="flex justify-between">
                <span className="text-[var(--color-ink-muted)]">
                  {lang === 'es' ? 'Alertas urgentes' : 'Urgent alerts'}
                </span>
                <span className="font-mono font-semibold text-[var(--color-accent)] tabular-nums">7</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-ink-muted)]">
                  {lang === 'es' ? 'Cobertura' : 'Coverage'}
                </span>
                <span className="font-mono text-[var(--color-ink)] tabular-nums">
                  11 {lang === 'es' ? 'días' : 'days'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (slug === 'feliapp-android') {
    return (
      <div
        data-ui="mockup-feliapp-android"
        className="flex h-full w-full items-center justify-center bg-[var(--color-surface-subtle)] p-4 sm:p-6"
      >
        <div className="grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-4">
            <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-2">
              <span className="text-[11px] font-medium text-[var(--color-ink)]">
                {lang === 'es' ? 'Reposición' : 'Restock'}
              </span>
              <span className="rounded-sm bg-[var(--color-accent-soft)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-accent)]">
                Android
              </span>
            </div>
            <div className="mt-2.5 space-y-2 text-[11px]">
              {[
                [lang === 'es' ? 'Críticos' : 'Urgent', '7', 'text-[var(--color-accent)]'],
                [lang === 'es' ? 'Pedidos pend.' : 'Pending orders', '4', 'text-[var(--color-ink)]'],
                [lang === 'es' ? 'Sync POS' : 'POS Sync', 'Live', 'text-[var(--color-signal)]'],
              ].map(([label, val, color]) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-[var(--color-ink-muted)]">{label}</span>
                  <span className={`font-mono font-medium tabular-nums ${color}`}>{val}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-4">
            <div className="border-b border-[var(--color-line)] pb-2">
              <span className="text-[11px] font-medium text-[var(--color-ink)]">
                {lang === 'es' ? 'Cuentas Corrientes' : 'Customer Credit'}
              </span>
            </div>
            <div className="mt-2.5 space-y-1.5 text-[11px]">
              {[
                ['M. Gómez', '$ 14.200'],
                ['L. Fernández', '$ 8.500'],
                ['C. Díaz', '$ 0'],
              ].map(([client, balance]) => (
                <div
                  key={client}
                  className="flex items-center justify-between border-b border-[var(--color-line)]/50 pb-1 last:border-0"
                >
                  <span className="truncate pr-2 text-[var(--color-ink-secondary)]">{client}</span>
                  <span className="font-mono text-[var(--color-ink)] tabular-nums">{balance}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-4">
            <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-2">
              <span className="text-[11px] font-medium text-[var(--color-ink)]">
                {lang === 'es' ? 'Placas & Promos' : 'Flyers & Promos'}
              </span>
              <span className="font-mono text-[10px] text-[var(--color-signal)]">ML Kit</span>
            </div>
            <div className="mt-3 rounded-sm border border-dashed border-[var(--color-line-strong)] bg-[var(--color-ground)] p-2.5 text-center">
              <p className="font-mono text-[10px] text-[var(--color-accent)]">
                {lang === 'es' ? 'Combo Semana · -15%' : 'Weekly Combo · -15%'}
              </p>
              <p className="mt-1 text-[10px] text-[var(--color-ink-muted)]">
                {lang === 'es' ? 'Exportar PNG → WhatsApp' : 'Export PNG → WhatsApp'}
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (slug === 'mdc-sales') {
    return (
      <div
        data-ui="mockup-mdc"
        className="flex h-full w-full flex-col justify-between bg-[var(--color-surface-subtle)] p-4 sm:p-6"
      >
        <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-4">
            <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-2">
              <span className="font-mono text-[10px] text-[var(--color-ink-muted)]">
                {lang === 'es' ? 'Factura por foto' : 'Photo invoice scan'}
              </span>
              <span className="rounded-sm bg-[var(--color-accent-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-accent)]">
                Gemini AI
              </span>
            </div>
            <div className="mt-3 space-y-1.5 text-[11px]">
              <div className="flex justify-between">
                <span className="text-[var(--color-ink-muted)]">
                  {lang === 'es' ? 'Fábrica' : 'Factory'}
                </span>
                <span className="font-medium text-[var(--color-ink)]">Alimentos Norte S.A.</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-ink-muted)]">
                  {lang === 'es' ? 'Cliente' : 'Client'}
                </span>
                <span className="font-medium text-[var(--color-ink)]">Mayorista Central</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-ink-muted)]">
                  {lang === 'es' ? 'Importe' : 'Amount'}
                </span>
                <span className="font-mono font-semibold text-[var(--color-ink)] tabular-nums">
                  $ 1.480.000
                </span>
              </div>
              <div className="flex justify-between border-t border-[var(--color-line)] pt-2 text-[var(--color-signal)]">
                <span>{lang === 'es' ? 'Comisión automática (5%)' : 'Auto commission (5%)'}</span>
                <span className="font-mono font-semibold tabular-nums">$ 74.000</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-4">
            <div>
              <p className="font-mono text-[10px] text-[var(--color-ink-muted)]">
                {lang === 'es' ? 'Comisiones del mes' : 'Monthly commissions'}
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-[var(--color-ink)] tabular-nums">
                $ 612.400
              </p>
              <div className="mt-3 space-y-2 text-[10px]">
                {[
                  ['Fábrica A', '68%'],
                  ['Fábrica B', '42%'],
                ].map(([label, pct]) => (
                  <div key={label}>
                    <div className="mb-1 flex justify-between text-[var(--color-ink-secondary)]">
                      <span>{label}</span>
                      <span className="font-mono tabular-nums">{pct}</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[var(--color-ground)]">
                      <div
                        className="h-1.5 rounded-full bg-[var(--color-accent)]"
                        style={{ width: pct }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-3 font-mono text-[10px] text-[var(--color-ink-muted)]">
              Android KMP ↔ Desktop Tauri
            </p>
          </div>
        </div>
      </div>
    )
  }

  // pilates-studio (NanApp)
  return (
    <div
      data-ui="mockup-nanapp"
      className="flex h-full w-full flex-col justify-between bg-[var(--color-surface-subtle)] p-4 sm:p-6"
    >
      <div className="mx-auto w-full max-w-2xl rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-4">
        <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-2.5">
          <span className="font-mono text-[10px] text-[var(--color-ink)]">
            {lang === 'es' ? 'NanApp · Grilla 5 camas por turno' : 'NanApp · 5-bed capacity grid'}
          </span>
          <span className="rounded-sm bg-[var(--color-signal-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-signal)] tabular-nums">
            {lang === 'es' ? '86% ocupación' : '86% occupancy'}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
          {[
            { time: '09:00', filled: 5, note: lang === 'es' ? 'Completo' : 'Full' },
            { time: '10:00', filled: 4, note: lang === 'es' ? '1 libre (ausencia)' : '1 open (absence)' },
            { time: '18:00', filled: 5, note: lang === 'es' ? '+1 recupero' : '+1 make-up' },
          ].map((slot) => (
            <div
              key={slot.time}
              className="rounded-sm border border-[var(--color-line)] bg-[var(--color-ground)] p-2.5"
            >
              <div className="flex items-center justify-between font-mono text-[11px] font-semibold tabular-nums">
                <span className="text-[var(--color-ink)]">{slot.time}</span>
                <span className="text-[var(--color-accent)]">{slot.filled}/5</span>
              </div>
              <div className="mt-2 flex gap-1">
                {[0, 1, 2, 3, 4].map((bed) => (
                  <span
                    key={bed}
                    className={`h-1.5 flex-1 rounded-full ${
                      bed < slot.filled ? 'bg-[var(--color-signal)]' : 'bg-[var(--color-line-strong)]'
                    }`}
                  />
                ))}
              </div>
              <p className="mt-1.5 text-[10px] text-[var(--color-ink-muted)]">{slot.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-line)] pt-2.5 text-[10px]">
          <span className="text-[var(--color-ink-secondary)]">
            {lang === 'es' ? 'WorkManager: 2 cuotas vencen hoy' : 'WorkManager: 2 renewals due today'}
          </span>
          <span className="font-mono font-medium text-[var(--color-signal)]">
            {lang === 'es' ? 'Ficha WhatsApp ✓' : 'WhatsApp Card ✓'}
          </span>
        </div>
      </div>
    </div>
  )
}
