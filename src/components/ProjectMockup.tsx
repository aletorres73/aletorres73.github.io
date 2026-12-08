import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

interface ProjectMockupProps {
  slug: string
  compact?: boolean
}

/**
 * Vistas previas ilustrativas con datos 100% ficticios y lenguaje de negocio.
 * Se muestran automáticamente mientras el proyecto no tenga capturas o videos cargados en src/data/media.ts.
 */
export function ProjectMockup({ slug, compact = false }: ProjectMockupProps) {
  const { lang } = useLanguage()
  const [tab, setTab] = useState<number>(0)

  if (slug === 'wholesale-suite') {
    const isDesktop = !compact && tab === 1
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#F2F0EA] p-4 sm:p-6">
        {!compact && (
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="inline-flex rounded-sm border border-[var(--color-line)] bg-white p-0.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setTab(0)}
                className={`cursor-pointer rounded-[2px] px-2.5 py-1 ${
                  tab === 0 ? 'bg-[var(--color-ink)] text-white' : 'text-[var(--color-ink-secondary)]'
                }`}
              >
                {lang === 'es' ? 'Celular · Vendedores' : 'Mobile · Sales Reps'}
              </button>
              <button
                type="button"
                onClick={() => setTab(1)}
                className={`cursor-pointer rounded-[2px] px-2.5 py-1 ${
                  tab === 1 ? 'bg-[var(--color-ink)] text-white' : 'text-[var(--color-ink-secondary)]'
                }`}
              >
                {lang === 'es' ? 'Computadora · Fábrica' : 'Desktop · Factory'}
              </button>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-ink-muted)]">
              {lang === 'es' ? 'En tiempo real' : 'Live sync'}
            </span>
          </div>
        )}

        {isDesktop ? (
          <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-md border border-[var(--color-line)] bg-white">
            <div className="flex items-center justify-between border-b border-[var(--color-line)] bg-[#F7F6F2] px-4 py-2 text-[11px]">
              <span className="font-medium text-[var(--color-ink)]">
                {lang === 'es' ? 'Panel Fábrica · Carga desde Excel' : 'Factory Panel · Excel Import'}
              </span>
              <span className="rounded-sm bg-[var(--color-accent-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-accent)]">
                {lang === 'es' ? 'Planilla actualizada' : 'Sheet updated'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 p-4 text-xs">
              <div className="rounded-sm border border-[var(--color-line)] p-3">
                <p className="text-[10px] text-[var(--color-ink-muted)]">
                  {lang === 'es' ? 'Artículos al día' : 'Items updated'}
                </p>
                <p className="mt-1 font-mono text-lg font-semibold">148</p>
              </div>
              <div className="rounded-sm border border-[var(--color-line)] p-3">
                <p className="text-[10px] text-[var(--color-ink-muted)]">
                  {lang === 'es' ? 'Pedidos pendientes' : 'Pending orders'}
                </p>
                <p className="mt-1 font-mono text-lg font-semibold text-[var(--color-accent)]">12</p>
              </div>
              <div className="rounded-sm border border-[var(--color-line)] p-3">
                <p className="text-[10px] text-[var(--color-ink-muted)]">
                  {lang === 'es' ? 'En producción' : 'In production'}
                </p>
                <p className="mt-1 font-mono text-lg font-semibold">640 u.</p>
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
                  <span className="font-mono font-medium">{row[0]}</span>
                  <span className="text-[var(--color-ink-secondary)]">{row[1]}</span>
                  <span className="font-mono text-[var(--color-ink-muted)]">{row[2]}</span>
                  <span className="text-[var(--color-accent)]">{row[3]}</span>
                  <span className="text-right font-mono font-medium">{row[4]}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-5">
            <div className="rounded-md border border-[var(--color-line)] bg-white p-3.5 sm:col-span-3">
              <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-2">
                <div>
                  <p className="font-mono text-[10px] text-[var(--color-ink-muted)]">
                    {lang === 'es' ? 'Temporada Otoño' : 'Autumn Collection'}
                  </p>
                  <p className="text-xs font-semibold">
                    {lang === 'es' ? 'Bota Urbana Cuero' : 'Urban Leather Boot'}
                  </p>
                </div>
                <span className="rounded-sm bg-[var(--color-accent-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-accent)]">
                  {lang === 'es' ? 'Catálogo PDF' : 'PDF Catalog'}
                </span>
              </div>
              <p className="mt-2.5 text-[10px] text-[var(--color-ink-muted)]">
                {lang === 'es' ? 'Stock disponible por talle (Negro)' : 'Available stock by size (Black)'}
              </p>
              <div className="mt-1.5 grid grid-cols-6 gap-1 text-center font-mono text-[10px]">
                {[
                  ['36', '12'],
                  ['37', '18'],
                  ['38', '24'],
                  ['39', '16'],
                  ['40', '9'],
                  ['41', '5'],
                ].map(([size, qty]) => (
                  <div key={size} className="rounded-[2px] border border-[var(--color-line)] bg-[#F8F7F4] py-1">
                    <div className="text-[9px] text-[var(--color-ink-muted)]">T{size}</div>
                    <div className="font-semibold text-[var(--color-ink)]">{qty}</div>
                  </div>
                ))}
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[10px] text-[var(--color-ink-secondary)]">
                <span>{lang === 'es' ? 'En producción: +60' : 'In production: +60'}</span>
                <span>{lang === 'es' ? 'Por despachar: 24' : 'To dispatch: 24'}</span>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-md border border-[var(--color-line)] bg-white p-3.5 sm:col-span-2">
              <div>
                <p className="font-mono text-[10px] text-[var(--color-ink-muted)]">
                  {lang === 'es' ? 'PEDIDO #1084' : 'ORDER #1084'}
                </p>
                <p className="mt-1 text-xs font-semibold">
                  {lang === 'es' ? 'Distribuidora Sur' : 'South Retail Group'}
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--color-ink-secondary)]">
                  {lang === 'es' ? '3 curvas · 36 pares' : '3 size runs · 36 pairs'}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[var(--color-line)] pt-2">
                <span className="rounded-sm bg-[#EAF2EF] px-2 py-0.5 font-mono text-[10px] text-[var(--color-accent)]">
                  {lang === 'es' ? 'En proceso' : 'In progress'}
                </span>
                <span className="text-[10px] text-[var(--color-ink-muted)]">
                  {lang === 'es' ? 'Desde Excel' : 'Excel synced'}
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
      <div className="flex h-full w-full flex-col justify-between bg-[#F2F0EA] p-4 sm:p-6">
        {!compact && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-sm border border-[var(--color-line)] bg-white p-0.5 font-mono text-[11px]">
              {modes.map((m, idx) => (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => setTab(idx)}
                  className={`cursor-pointer rounded-[2px] px-2.5 py-1 ${
                    tab === idx
                      ? 'bg-[var(--color-ink)] text-white'
                      : 'text-[var(--color-ink-secondary)]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <span className="text-[11px] text-[var(--color-ink-muted)]">
              {lang === 'es' ? 'Probá cambiar el rubro' : 'Try switching trade'}
            </span>
          </div>
        )}

        <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-md border border-[var(--color-line)] bg-white p-3.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-accent)]">
                {current.entity} · {current.record}
              </span>
              <span className="font-mono text-[10px] text-[var(--color-ink-muted)]">15:30</span>
            </div>
            <p className="mt-1.5 text-xs font-semibold">{current.sample}</p>
            <div className="mt-3 space-y-1.5 text-[11px] text-[var(--color-ink-secondary)]">
              <div className="flex items-center justify-between rounded-[2px] bg-[#F8F7F4] px-2.5 py-1.5">
                <span>{lang === 'es' ? 'Evolución con 2 fotos' : 'Progress log + 2 photos'}</span>
                <span className="text-[10px] text-[var(--color-ink-muted)]">
                  {lang === 'es' ? 'Guardado' : 'Saved'}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-[2px] bg-[#EAF2EF] px-2.5 py-1.5 text-[var(--color-accent)]">
                <span>{lang === 'es' ? 'Recordatorio WhatsApp' : 'WhatsApp reminder'}</span>
                <span className="font-mono text-[10px]">
                  {lang === 'es' ? '1 toque' : '1 tap'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-md border border-[var(--color-line)] bg-white p-3.5">
            <div>
              <p className="font-mono text-[10px] text-[var(--color-ink-muted)]">
                {lang === 'es' ? 'CUENTA CORRIENTE' : 'CLIENT BALANCE'}
              </p>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-[11px] text-[var(--color-ink-secondary)]">
                  {lang === 'es' ? 'Saldo pendiente' : 'Balance due'}
                </span>
                <span className="font-mono text-sm font-semibold text-[var(--color-ink)]">$ 0,00</span>
              </div>
              <div className="mt-2 space-y-1 border-t border-[var(--color-line)] pt-2 font-mono text-[10px] text-[var(--color-ink-muted)]">
                <div className="flex justify-between">
                  <span>{lang === 'es' ? 'Sesión 12/11' : 'Visit 11/12'}</span>
                  <span>+$ 25.000</span>
                </div>
                <div className="flex justify-between text-[var(--color-accent)]">
                  <span>{lang === 'es' ? 'Pago transf.' : 'Paid'}</span>
                  <span>-$ 25.000</span>
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-[var(--color-line)] pt-2 text-[10px]">
              <span className="text-[var(--color-ink-muted)]">
                {lang === 'es' ? 'Abono mensual' : 'Monthly plan'}
              </span>
              <span className="font-medium text-[var(--color-accent)]">MercadoPago ✓</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (slug === 'retail-pos') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#F2F0EA] p-4 sm:p-6">
        <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-5">
          <div className="rounded-md border border-[var(--color-line)] bg-white p-3.5 sm:col-span-3">
            <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-2">
              <span className="text-[11px] font-medium text-[var(--color-ink)]">
                {lang === 'es' ? 'Caja mostrador · Cobro rápido' : 'Counter Checkout · Fast Sale'}
              </span>
              <span className="rounded-sm bg-[#EAF2EF] px-1.5 py-0.5 text-[10px] text-[var(--color-accent)]">
                {lang === 'es' ? 'Sin internet OK' : 'Offline OK'}
              </span>
            </div>
            <div className="mt-2 space-y-1.5 text-[11px]">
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
                  <span className="font-mono font-medium">{price}</span>
                </div>
              ))}
            </div>
            <div className="mt-2.5 flex items-center justify-between border-t border-[var(--color-line)] pt-2">
              <span className="text-[10px] text-[var(--color-ink-muted)]">
                {lang === 'es' ? 'Lector + atajos' : 'Scanner + keys'}
              </span>
              <span className="font-mono text-xs font-semibold text-[var(--color-ink)]">
                TOTAL $ 34.525
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-md border border-[var(--color-line)] bg-white p-3.5 sm:col-span-2">
            <div>
              <p className="text-[10px] font-medium text-[var(--color-ink-muted)]">
                {lang === 'es' ? 'QUÉ REPONER PRIMERO' : 'WHAT TO RESTOCK FIRST'}
              </p>
              <div className="mt-2.5 flex h-16 items-end gap-1.5">
                {[88, 72, 58, 40, 28, 18].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t-[2px] bg-[#E4E1D8]" style={{ height: `${h}%` }}>
                    {i < 2 && <div className="h-full w-full rounded-t-[2px] bg-[var(--color-accent)]" />}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 space-y-1 border-t border-[var(--color-line)] pt-2 text-[10px]">
              <div className="flex justify-between">
                <span className="text-[var(--color-ink-muted)]">
                  {lang === 'es' ? 'Faltantes urgentes' : 'Urgent restocks'}
                </span>
                <span className="font-mono font-semibold text-[#9A3412]">7</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-ink-muted)]">
                  {lang === 'es' ? 'Stock para' : 'Coverage'}
                </span>
                <span className="font-mono">11 {lang === 'es' ? 'días' : 'days'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (slug === 'mdc-sales') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#F2F0EA] p-4 sm:p-6">
        <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-md border border-[var(--color-line)] bg-white p-3.5">
            <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-2">
              <span className="text-[10px] font-medium text-[var(--color-ink-muted)]">
                {lang === 'es' ? 'FACTURA CARGADA POR FOTO' : 'INVOICE READ FROM PHOTO'}
              </span>
              <span className="rounded-sm bg-[#EAF2EF] px-2 py-0.5 text-[10px] text-[var(--color-accent)]">
                {lang === 'es' ? 'Automático' : 'Auto-filled'}
              </span>
            </div>
            <div className="mt-2.5 space-y-1.5 text-[11px]">
              <div className="flex justify-between">
                <span className="text-[var(--color-ink-muted)]">
                  {lang === 'es' ? 'Fábrica' : 'Factory'}
                </span>
                <span className="font-medium">Alimentos Norte S.A.</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-ink-muted)]">
                  {lang === 'es' ? 'Cliente' : 'Client'}
                </span>
                <span className="font-medium">Mayorista Central</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-ink-muted)]">
                  {lang === 'es' ? 'Importe' : 'Amount'}
                </span>
                <span className="font-mono font-semibold">$ 1.480.000</span>
              </div>
              <div className="flex justify-between border-t border-[var(--color-line)] pt-1.5 text-[var(--color-accent)]">
                <span>{lang === 'es' ? 'Tu comisión (5%)' : 'Your commission (5%)'}</span>
                <span className="font-mono font-semibold">$ 74.000</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-md border border-[var(--color-line)] bg-white p-3.5">
            <div>
              <p className="text-[10px] font-medium text-[var(--color-ink-muted)]">
                {lang === 'es' ? 'COMISIONES DEL MES' : 'MONTHLY COMMISSIONS'}
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-[var(--color-ink)]">
                $ 612.400
              </p>
              <div className="mt-2.5 space-y-1.5 text-[10px]">
                {[
                  ['Fábrica A', '68%'],
                  ['Fábrica B', '42%'],
                ].map(([label, pct]) => (
                  <div key={label}>
                    <div className="mb-0.5 flex justify-between text-[var(--color-ink-secondary)]">
                      <span>{label}</span>
                      <span className="font-mono">{pct}</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#EFECE5]">
                      <div className="h-1.5 rounded-full bg-[var(--color-accent)]" style={{ width: pct }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-3 text-[10px] text-[var(--color-ink-muted)]">
              {lang === 'es' ? 'Sincronizado en celular y computadora' : 'Synced on mobile & desktop'}
            </p>
          </div>
        </div>
      </div>
    )
  }

  // pilates-studio
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#F2F0EA] p-4 sm:p-6">
      <div className="mx-auto w-full max-w-2xl rounded-md border border-[var(--color-line)] bg-white p-3.5">
        <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-2">
          <span className="text-[10px] font-medium uppercase tracking-wider text-[var(--color-ink)]">
            {lang === 'es' ? 'GRILLA SEMANAL · 5 CAMAS POR TURNO' : 'WEEKLY GRID · 5 BEDS PER SLOT'}
          </span>
          <span className="rounded-sm bg-[#EAF2EF] px-2 py-0.5 font-mono text-[10px] text-[var(--color-accent)]">
            {lang === 'es' ? '86% ocupación' : '86% occupancy'}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
          {[
            { time: '09:00', filled: 5, note: lang === 'es' ? 'Completo' : 'Full' },
            { time: '10:00', filled: 4, note: lang === 'es' ? '1 libre (falta)' : '1 open (cancel)' },
            { time: '18:00', filled: 5, note: lang === 'es' ? '+1 recupero' : '+1 make-up' },
          ].map((slot) => (
            <div key={slot.time} className="rounded-sm border border-[var(--color-line)] bg-[#F8F7F4] p-2.5">
              <div className="flex items-center justify-between font-mono text-[11px] font-semibold">
                <span>{slot.time}</span>
                <span className="text-[var(--color-accent)]">{slot.filled}/5</span>
              </div>
              <div className="mt-2 flex gap-1">
                {[0, 1, 2, 3, 4].map((bed) => (
                  <span
                    key={bed}
                    className={`h-1.5 flex-1 rounded-full ${
                      bed < slot.filled ? 'bg-[var(--color-accent)]' : 'bg-[#DCD8CE]'
                    }`}
                  />
                ))}
              </div>
              <p className="mt-1.5 text-[10px] text-[var(--color-ink-muted)]">{slot.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-line)] pt-2 text-[10px] text-[var(--color-ink-secondary)]">
          <span>{lang === 'es' ? 'Aviso: 2 cuotas vencen hoy' : 'Alert: 2 renewals due today'}</span>
          <span className="font-medium text-[var(--color-accent)]">
            {lang === 'es' ? 'Ficha por WhatsApp ✓' : 'WhatsApp Card ✓'}
          </span>
        </div>
      </div>
    </div>
  )
}
