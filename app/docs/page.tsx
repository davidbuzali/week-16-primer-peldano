import type { Metadata } from 'next'
import Link from 'next/link'
import { Editorial } from '@/src/distribution/Editorial'

export const metadata: Metadata = { title: 'Documentación | Primer Peldaño' }

const repository = 'https://github.com/davidbuzali/week-16-primer-peldano'
const branch = `${repository}/blob/codex/week-17-business`

export default function Docs() {
  return (
    <Editorial>
      <article className="distribution-article distribution-evaluation">
        <p className="distribution-kicker">Documentación del proyecto</p>
        <h1>Cómo se construyó y qué sigue</h1>
        <ul>
          <li><a href={`${branch}/docs/PACKET.md`}>Paquete y evidencia de las entregas</a></li>
          <li><a href={`${branch}/docs/IMPLEMENTATION_PROMPT.md`}>Biblioteca de instrucciones y proceso de producción</a></li>
          <li><a href={`${branch}/DECISIONS.md`}>Bitácora de decisiones y cambios</a></li>
          <li><a href={`${branch}/docs/TESTING.md`}>Pruebas documentadas y resultado de la corrección</a></li>
          <li><a href={`${branch}/docs/PERSONA.md`}>Personas ficticias y tareas de prueba</a></li>
          <li><a href={`${repository}/tree/codex/week-17-business`}>Repositorio de la entrega</a></li>
        </ul>
        <section id="version-2" className="distribution-body">
          <h2>Tres próximos desarrollos</h2>
          <ol>
            <li><strong>Acuse desde Calidad.</strong> Confirmar la recepción por referencia y mostrar la fecha de respuesta cuando un relato pueda perderse antes del primer filtro.</li>
            <li><strong>Relato breve y editable.</strong> Ayudar a contar el defecto, la acción y la comprobación sin exigir nombres ni documentos cuando un CV deje fuera experiencia pertinente.</li>
            <li><strong>Seguimiento para RR. HH.</strong> Probar que un registro de casos pendientes y fechas ahorra tiempo frente a la lista actual, con acceso restringido y uso limitado a la vacante.</li>
          </ol>
          <p>Son propuestas. Primero se prueba una vacante con el canal de la empresa y la lista existente.</p>
        </section>
        <Link href="/actividad">Consultar actividad documentada</Link>
      </article>
    </Editorial>
  )
}
