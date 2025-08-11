'use client'

import Link from 'next/link'
import NextImage from 'next/image'
import { useEffect, useState } from 'react'
import { Menu, ChevronDown, ArrowUp } from 'lucide-react'

import background from '../imgs/9.png'
import backgroundCTA from '../imgs/7.png'
import logos from '../imgs/logos-asociados.png'
import { Button } from '@/components/ui/button'

/* =======================
   CONFIG — EDITA AQUÍ
======================= */
const CONFIG = {
    companyName: '[NOMBRE LEGAL]',
    domain: '[DOMINIO]',
    rfc: '[RFC]',
    jurisdiction: '[Oaxaca, México]',
    contactEmail: '[soporte@backsagemusica.com]',
    legalEmail: '[legal@backsagemusica.com]',
    privacyUrl: '[https://tu-dominio/privacidad]',
    lastUpdate: '8 de agosto de 2025',
    version: 'v1.0',
    supportHours: '[L–V 9:00–18:00]',
    limits: {
        perOperation: '[MXN $__ / USD $__]',
        perDayMonth: '[_ / _]',
        timeToProcess: '[X–Y días hábiles]',
        extraValidation: '[monto, cuenta nueva, frecuencia]',
        fees: '[fijo/%/mixto]',
        notifications: 'Email (SendGrid/Mailgun), Web',
    },
}

/* =======================
   DATOS — ÍNDICE
======================= */
const SECTIONS = [
    { id: '1', label: '1. Aceptación' },
    { id: '2', label: '2. Definiciones' },
    { id: '3', label: '3. Cuenta y elegibilidad' },
    { id: '4', label: '4. Verificación (KYC/AML)' },
    { id: '5', label: '5. Uso y roles' },
    { id: '6', label: '6. Retiros, límites y plazos' },
    { id: '7', label: '7. Comisiones e impuestos' },
    { id: '8', label: '8. Moneda y operaciones internacionales' },
    { id: '9', label: '9. Alertas y retención de fondos' },
    { id: '10', label: '10. Contenido del usuario' },
    { id: '11', label: '11. Propiedad intelectual' },
    { id: '12', label: '12. Privacidad' },
    { id: '13', label: '13. Servicios de terceros' },
    { id: '14', label: '14. Disponibilidad' },
    { id: '15', label: '15. Responsabilidad' },
    { id: '16', label: '16. Indemnización' },
    { id: '17', label: '17. Cambios a los Términos' },
    { id: '18', label: '18. Suspensión y terminación' },
    { id: '19', label: '19. Ley aplicable y jurisdicción' },
    { id: '20', label: '20. Disputas' },
    { id: '21', label: '21. Comunicaciones' },
    { id: '22', label: '22. Limitaciones del servicio' },
    { id: '23', label: '23. Prohibiciones' },
    { id: '24', label: '24. Soporte' },
    { id: 'anexo', label: 'Anexo A — Parámetros operativos' },
]

export default function TerminosPage() {
    const [openTOC, setOpenTOC] = useState(false)
    const [active, setActive] = useState<string>('1')
    const [showTop, setShowTop] = useState(false)

    useEffect(() => {
        const onScroll = () => {
            // resaltar sección activa
            const offsets = SECTIONS.map(s => {
                const el = document.getElementById(s.id)
                return el ? { id: s.id, top: el.getBoundingClientRect().top } : { id: s.id, top: Infinity }
            })
            const current = offsets
                .filter(o => o.top <= (window.innerHeight * 0.25))
                .sort((a, b) => b.top - a.top)[0]?.id
            if (current) setActive(current)

            // mostrar botón volver arriba
            setShowTop(window.scrollY > 400)
        }
        window.addEventListener('scroll', onScroll, { passive: true })
        onScroll()
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const scrollToTop = () => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
    }

    return (
        <div className="min-h-screen bg-white">
            {/* HERO */}
            <section className="relative min-h-[56vh] md:min-h-[64vh] flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
                    style={{ backgroundImage: `url(${background.src})` }}
                    aria-hidden
                />
                <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]" aria-hidden />
                <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
                    <p className="text-xs tracking-wider text-gray-700 mb-4 font-medium uppercase">
                        Backstage Música
                    </p>
                    <h1 className="text-4xl md:text-6xl font-bold text-black mb-3 leading-tight">
                        Términos y Condiciones
                    </h1>
                    <p className="text-gray-700">
                        Última actualización:{' '}
                        <span className="font-semibold">{CONFIG.lastUpdate}</span>
                    </p>
                    <div className="mt-8 hidden sm:block">
                        <NextImage
                            src={logos}
                            alt="Aliados"
                            width={1737}
                            height={59}
                            className="mx-auto w-full max-w-[820px] h-auto"
                            priority
                        />
                    </div>
                </div>
            </section>


            {/* ÍNDICE + CONTENIDO */}
            <section className="px-6 py-10">
                <div className="max-w-6xl mx-auto grid md:grid-cols-[320px_1fr] gap-10">
                    {/* TOC móvil */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setOpenTOC(v => !v)}
                            className="w-full flex items-center justify-between rounded-xl border bg-gray-50 px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black/20"
                        >
                            <span className="flex items-center gap-2">
                                <Menu className="w-4 h-4" /> Contenido
                            </span>
                            <ChevronDown className={`w-4 h-4 transition-transform ${openTOC ? 'rotate-180' : ''}`} />
                        </button>
                        {openTOC && (
                            <nav className="mt-3 rounded-xl border bg-white shadow-sm">
                                <ul className="max-h-[50vh] overflow-auto p-2">
                                    {SECTIONS.map(s => (
                                        <li key={s.id}>
                                            <a
                                                href={`#${s.id}`}
                                                onClick={() => setOpenTOC(false)}
                                                className={`block rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black/20 ${active === s.id ? 'bg-gray-100 text-gray-900' : 'text-gray-700 hover:bg-gray-50'
                                                    }`}
                                            >
                                                {s.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        )}
                    </div>

                    {/* TOC desktop */}
                    <aside className="hidden md:block">
                        <nav className="sticky top-6 p-6 rounded-2xl bg-white shadow-sm border">
                            <p className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wide">Contenido</p>
                            <ul className="space-y-1 text-sm">
                                {SECTIONS.map(s => (
                                    <li key={s.id}>
                                        <a
                                            href={`#${s.id}`}
                                            className={`block rounded-lg px-3 py-2 transition-colors focus:outline-none focus:ring-2 focus:ring-black/20 ${active === s.id ? 'bg-gray-100 text-gray-900' : 'text-gray-700 hover:bg-gray-50'
                                                }`}
                                        >
                                            {s.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </aside>

                    {/* CONTENIDO */}
                    <article className="max-w-none">
                        <LegalNote />
                        <Separator />

                        {/* Secciones */}
                        <Section id="1" title="1. Aceptación">
                            <p>
                                Al usar el sitio y aplicaciones de <strong>{CONFIG.domain}</strong> operadas por{' '}
                                <strong>{CONFIG.companyName}</strong> (la “Plataforma”), aceptas estos Términos.
                                Si no estás de acuerdo, no utilices la Plataforma.
                            </p>
                        </Section>

                        <Section id="2" title="2. Definiciones">
                            <ul className="list-disc pl-6 space-y-1">
                                <li><strong>Artista:</strong> usuario que registra solicitudes de retiro y recibe pagos.</li>
                                <li><strong>Administrador:</strong> usuario con permisos para revisar y aprobar operaciones.</li>
                                <li><strong>Solicitud de Retiro:</strong> petición para transferir fondos a una cuenta registrada.</li>
                                <li><strong>Cuenta Registrada:</strong> cuenta bancaria nacional/internacional o PayPal autorizada.</li>
                                <li><strong>Comisiones:</strong> cargos por uso de la Plataforma u operaciones específicas.</li>
                            </ul>
                        </Section>

                        <Section id="3" title="3. Cuenta y elegibilidad">
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Debes tener al menos 18 años y capacidad legal para contratar.</li>
                                <li>Proporciona información veraz y mantenla actualizada.</li>
                                <li>Eres responsable de la confidencialidad de tus credenciales.</li>
                                <li>Podemos suspender o cerrar cuentas por incumplimientos o riesgos operativos/fraude.</li>
                            </ul>
                        </Section>

                        <Section id="4" title="4. Verificación (KYC/AML)">
                            <p>
                                Podemos solicitar identificación, comprobantes bancarios y fiscales (p. ej., RFC en México) para
                                cumplir con políticas de PLD/AML y “Conozca a su Cliente”. Autorizas verificaciones con terceros.
                            </p>
                        </Section>

                        <Section id="5" title="5. Uso y roles">
                            <ul className="list-disc pl-6 space-y-1">
                                <li><strong>Artistas:</strong> registrar cuentas, solicitar retiros, ver estatus y subir comprobantes.</li>
                                <li><strong>Administradores:</strong> revisar solicitudes, aplicar políticas de riesgo y configurar límites.</li>
                                <li>Prohibido usar la Plataforma para actividades ilícitas o que violen derechos de terceros.</li>
                            </ul>
                        </Section>

                        <Section id="6" title="6. Retiros, límites y plazos">
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Retiros solo a cuentas verificadas.</li>
                                <li><strong>Límites:</strong> por operación/día/mes según configuración interna. {CONFIG.limits.perDayMonth}.</li>
                                <li><strong>Plazos:</strong> procesamiento en {CONFIG.limits.timeToProcess} tras aprobación.</li>
                                <li><strong>Comisiones adicionales:</strong> por conversión de moneda o retiros internacionales.</li>
                            </ul>
                        </Section>

                        <Section id="7" title="7. Comisiones e impuestos">
                            <p>
                                Se aplicarán comisiones informadas antes de confirmar operaciones. Los impuestos aplicables (IVA/ISR) son
                                responsabilidad del usuario; <strong>{CONFIG.companyName}</strong> emitirá CFDI cuando corresponda.
                            </p>
                        </Section>

                        <Section id="8" title="8. Moneda y operaciones internacionales">
                            <p>
                                En retiros internacionales, aplican tipos de cambio de terceros y cargos de bancos corresponsales.
                                Pueden existir demoras fuera de nuestro control.
                            </p>
                        </Section>

                        <Section id="9" title="9. Alertas y retención de fondos">
                            <p>
                                El sistema puede generar alertas por montos altos, retiros múltiples o patrones inusuales.
                                Podemos retener temporalmente fondos ante investigaciones, disputas o sospechas de fraude.
                            </p>
                        </Section>

                        <Section id="10" title="10. Contenido del usuario">
                            <p>
                                Eres titular del contenido que subas y garantizas que tienes derechos sobre él.
                                Concedes una licencia limitada para almacenarlo y procesarlo con fines operativos.
                            </p>
                        </Section>

                        <Section id="11" title="11. Propiedad intelectual">
                            <p>
                                La Plataforma, marcas, código y contenido propio son de <strong>{CONFIG.companyName}</strong> o
                                licenciantes. Se otorga una licencia limitada, no exclusiva e intransferible de uso.
                            </p>
                        </Section>

                        <Section id="12" title="12. Privacidad">
                            <p>
                                El tratamiento de datos se rige por el <strong>Aviso de Privacidad</strong> disponible en{' '}
                                <Link href={CONFIG.privacyUrl} className="underline underline-offset-4">
                                    {CONFIG.privacyUrl}
                                </Link>. Implementamos medidas razonables de seguridad.
                            </p>
                        </Section>

                        <Section id="13" title="13. Servicios de terceros">
                            <p>
                                Usamos servicios de terceros (p. ej., envío de correos, validaciones bancarias).
                                Su uso está sujeto a sus propios términos y políticas.
                            </p>
                        </Section>

                        <Section id="14" title="14. Disponibilidad">
                            <p>
                                La Plataforma se ofrece “como está” y “según disponibilidad”.
                                Pueden existir mantenimientos o interrupciones temporales.
                            </p>
                        </Section>

                        <Section id="15" title="15. Responsabilidad">
                            <p>
                                En la medida permitida por la ley, <strong>{CONFIG.companyName}</strong> no será responsable por daños
                                indirectos o lucro cesante. La responsabilidad total se limita a las comisiones pagadas por ti en los
                                [X] meses previos al evento.
                            </p>
                        </Section>

                        <Section id="16" title="16. Indemnización">
                            <p>
                                Aceptas indemnizar y mantener indemne a <strong>{CONFIG.companyName}</strong> por reclamaciones
                                derivadas de tu uso, tu contenido o el incumplimiento de estos Términos.
                            </p>
                        </Section>

                        <Section id="17" title="17. Cambios a los Términos">
                            <p>
                                Podemos modificar estos Términos con notificación a través de la Plataforma o por correo.
                                El uso posterior implica aceptación.
                            </p>
                        </Section>

                        <Section id="18" title="18. Suspensión y terminación">
                            <p>
                                Podemos suspender o cerrar tu cuenta por incumplimientos, fraude o requerimientos legales.
                                Puedes pedir la cancelación a <strong>{CONFIG.contactEmail}</strong>.
                            </p>
                        </Section>

                        <Section id="19" title="19. Ley aplicable y jurisdicción">
                            <p>
                                Estos Términos se rigen por las leyes de México. Jurisdicción: <strong>{CONFIG.jurisdiction}</strong>.
                            </p>
                        </Section>

                        <Section id="20" title="20. Disputas">
                            <p>
                                Antes de acciones judiciales, las partes intentarán negociación de buena fe por al menos 30 días.
                                La mediación o arbitraje podrá acordarse por escrito.
                            </p>
                        </Section>

                        <Section id="21" title="21. Comunicaciones">
                            <p>
                                Aceptas recibir comunicaciones electrónicas relacionadas con tu cuenta y la operación del servicio.
                            </p>
                        </Section>

                        <Section id="22" title="22. Limitaciones del servicio">
                            <ul className="list-disc pl-6 space-y-1">
                                <li>La Plataforma no es una institución financiera.</li>
                                <li>Los fondos provienen de relaciones comerciales externas; aquí se gestiona flujo y solicitudes.</li>
                                <li>Disputas comerciales ajenas deben resolverse entre las partes involucradas.</li>
                            </ul>
                        </Section>

                        <Section id="23" title="23. Prohibiciones">
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Suplantación de identidad, fraude o actividades ilícitas.</li>
                                <li>Vulnerar seguridad, scraping no autorizado o carga de malware.</li>
                            </ul>
                        </Section>

                        <Section id="24" title="24. Soporte">
                            <p>
                                Soporte: <strong>{CONFIG.contactEmail}</strong> — Horario: {CONFIG.supportHours}, zona America/Mexico_City.
                            </p>
                            <p className="text-sm text-gray-500 mt-2">
                                <strong>Contacto legal:</strong> {CONFIG.companyName}, RFC {CONFIG.rfc}.
                            </p>
                        </Section>

                        {/* ANEXO */}
                        <Section id="anexo" title="Anexo A — Parámetros operativos">
                            <div className="overflow-x-auto rounded-xl border">
                                <table className="w-full text-sm">
                                    <thead className="bg-gray-50 text-gray-600">
                                        <tr>
                                            <th className="text-left px-4 py-3 font-semibold">Parámetro</th>
                                            <th className="text-left px-4 py-3 font-semibold">Valor</th>
                                            <th className="text-left px-4 py-3 font-semibold">Notas</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        <Row label="Límite por operación" value={CONFIG.limits.perOperation} notes="Configurable por admin" />
                                        <Row label="Límite diario / mensual" value={CONFIG.limits.perDayMonth} notes="Por usuario" />
                                        <Row label="Plazo estándar de retiro" value={CONFIG.limits.timeToProcess} notes="Tras aprobación" />
                                        <Row label="Validaciones adicionales" value={CONFIG.limits.extraValidation} notes="Activan revisión" />
                                        <Row label="Esquema de comisiones" value={CONFIG.limits.fees} notes="Se informa antes de confirmar" />
                                        <Row label="Notificaciones" value={CONFIG.limits.notifications} notes="Eventos clave" />
                                    </tbody>
                                </table>
                            </div>
                        </Section>

                        {/* volver arriba */}
                        <div className="pt-10">
                            <button
                                onClick={scrollToTop}
                                className="text-sm text-gray-600 hover:text-black transition-colors underline focus:outline-none focus:ring-2 focus:ring-black/20"
                            >
                                Volver arriba
                            </button>
                        </div>
                    </article>
                </div>
            </section>

            {/* CTA FINAL */}
            <section
                className="relative py-20 px-6 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${backgroundCTA.src})` }}
            >
                <div className="absolute inset-0 bg-blue-900/50" aria-hidden />
                <div className="relative max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">¿Lista para publicarlo?</h2>
                    <Link href="/login">
                        <Button className="bg-white hover:bg-gray-100 text-black px-8 py-3 rounded-full text-lg font-medium transition-all duration-300 hover:scale-105">
                            Iniciar Sesión
                        </Button>
                    </Link>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="bg-black text-white py-12 px-6">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                    <p className="text-gray-400 text-sm">
                        © {new Date().getFullYear()} Backstage Música. Todos los derechos reservados.
                    </p>
                    <div className="flex gap-6 text-sm text-gray-400">
                        <Link href="/terminos" className="hover:text-white transition-colors">Términos</Link>
                        <Link href="/privacidad" className="hover:text-white transition-colors">Privacidad</Link>
                        <Link href="/cookies" className="hover:text-white transition-colors">Cookies</Link>
                    </div>
                </div>
            </footer>

            {/* botón flotante volver arriba */}
            {showTop && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-6 right-6 rounded-full border shadow-lg bg-white p-3 text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black/20"
                    aria-label="Volver arriba"
                    title="Volver arriba"
                >
                    <ArrowUp className="w-5 h-5" />
                </button>
            )}
        </div>
    )
}

/* =======================
   COMPONENTES PEQUEÑOS
======================= */
function InfoChip({ label, value }: { label: string; value: string }) {
    return (
        <div className="px-5 py-4">
            <p className="text-[11px] uppercase tracking-wide text-gray-500 font-semibold">{label}</p>
            <p className="text-sm md:text-base font-medium text-gray-900">{value}</p>
        </div>
    )
}

function Separator() {
    return <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent my-8" />
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
    return (
        <section id={id} className="scroll-mt-24">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">{title}</h2>
            <div className="mt-3 text-gray-700 leading-relaxed space-y-3">{children}</div>
            <Separator />
        </section>
    )
}

function Row({ label, value, notes }: { label: string; value: string; notes?: string }) {
    return (
        <tr className="hover:bg-gray-50">
            <td className="px-4 py-3 font-medium text-gray-900">{label}</td>
            <td className="px-4 py-3 text-gray-700">{value}</td>
            <td className="px-4 py-3 text-gray-500">{notes}</td>
        </tr>
    )
}

function LegalNote() {
    return (
        <div className="rounded-xl border bg-amber-50 text-amber-900 px-5 py-4 text-sm">
            <p>
                <strong>Nota:</strong> Este documento es informativo y no constituye asesoría legal.
                Revísalo con un abogado antes de publicarlo.
            </p>
        </div>
    )
}
