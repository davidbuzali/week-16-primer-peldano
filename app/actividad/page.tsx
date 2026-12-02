import type { Metadata } from 'next'
import Link from 'next/link'
import { Editorial } from '@/src/distribution/Editorial'

export const metadata: Metadata = { title: 'Actividad | Primer Peldaño' }

export default function Activity() {
  return (
    <Editorial>
      <article className="distribution-article distribution-evaluation">
        <p className="distribution-kicker">Corte al 2 de diciembre de 2026</p>
        <h1>Actividad documentada</h1>
        <dl>
          <dt><strong>Personas externas distintas con uso observado</strong></dt>
          <dd>0 documentadas en los registros. La meta del curso es 10.</dd>
          <dt><strong>Difusión</strong></dt>
          <dd>Sin envíos reales documentados. Las aperturas y descargas externas no se midieron.</dd>
          <dt><strong>Uso repetido y adopción</strong></dt>
          <dd>Sin uso repetido ni traspasos completos verificados en una vacante real.</dd>
          <dt><strong>Disposición de pago</strong></dt>
          <dd>Sin piloto pagado ni aceptación documentada del precio propuesto.</dd>
        </dl>
        <p>Las pruebas del navegador y las personas simuladas tienen su propio registro. El ensayo público es ficticio y el registro de la demo se queda en el dispositivo.</p>
        <p><Link href="/caso">Abrir el caso que se comparte</Link> · <a href="/semana-15/lista-rh.pdf">Abrir la lista para RR. HH.</a> · <Link href="/evidence#registro-local">Abrir el registro local de la demo</Link></p>
        <p>El siguiente paso es compartir el caso y la lista por WhatsApp únicamente con contactos que acepten recibirlos. Cada contacto puede contestar en el mismo hilo. Cuenta una vez a quien confirme que usó la práctica, y registra la respuesta de Calidad por separado.</p>
      </article>
    </Editorial>
  )
}
