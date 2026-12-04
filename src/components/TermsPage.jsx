import { useEffect } from 'react'
import { config } from '../config.js'
import { content } from '../data/content.js'
import Footer from './Footer.jsx'

const sections = [
  {
    id: 'aceptacion',
    title: '1. Aceptación de los términos',
    paragraphs: [
      'Estos Términos y Condiciones regulan el acceso y uso de Adalace ERP. Al crear una cuenta, acceder o utilizar la plataforma, el cliente y sus usuarios aceptan estas condiciones y las normas aplicables.',
      'Si una persona actúa en nombre de una empresa u organización, declara contar con autorización para hacerlo. Si no está de acuerdo con estos términos, debe abstenerse de crear una cuenta o utilizar el servicio. Los derechos que no puedan renunciarse conforme a la ley permanecen vigentes.',
    ],
  },
  {
    id: 'servicio',
    title: '2. Descripción del servicio',
    paragraphs: [
      'Adalace ERP es una plataforma de gestión empresarial para comercios y empresas. Según las funcionalidades habilitadas y el plan contratado, puede incluir herramientas para:',
    ],
    bullets: [
      'Gestionar clientes y proveedores.',
      'Administrar productos, inventario y movimientos de stock.',
      'Registrar ventas y métodos de pago.',
      'Gestionar sucursales y depósitos.',
      'Administrar caja y movimientos financieros.',
      'Emitir facturas y acceder a otras funciones que se habiliten para el plan.',
    ],
    extra: 'Las funciones, límites y módulos disponibles pueden variar entre planes y evolucionar con el servicio. La contratación no incluye una funcionalidad que no haya sido ofrecida o acordada expresamente.',
  },
  {
    id: 'cuentas',
    title: '3. Registro y cuentas de usuario',
    paragraphs: [
      'Para utilizar las funciones que requieren una cuenta, el cliente debe completar el proceso de registro con información correcta y mantenerla actualizada. La creación de una cuenta puede requerir datos de contacto y de la organización, así como la aceptación de las condiciones comerciales aplicables.',
      'El inicio de sesión mediante Google OAuth puede estar disponible como alternativa de autenticación. Su uso también está sujeto a las condiciones y políticas de Google.',
    ],
    bullets: [
      'Cada usuario debe proteger sus credenciales y avisar al administrador de su organización si sospecha que fueron comprometidas.',
      'El cliente y sus administradores son responsables de asignar y retirar permisos, autorizar únicamente a las personas que deban acceder y gestionar el uso de las cuentas de su organización.',
      'El cliente responde por las actividades realizadas desde las cuentas de usuarios que autorizó, sin perjuicio de investigar accesos no autorizados y de los derechos que establezca la ley.',
    ],
  },
  {
    id: 'planes',
    title: '4. Planes y suscripciones',
    paragraphs: [
      'Adalace ERP contempla los planes BASIC, PRO y ENTERPRISE. Las prestaciones y restricciones concretas de cada plan deben informarse antes de contratar y pueden diferir según la propuesta comercial vigente.',
    ],
    groups: [
      {
        title: 'BASIC',
        items: [
          'Módulos: clientes, ventas, inventario, gestión y movimientos de stock, métodos de pago, sucursales y depósitos.',
          'Usuarios: 1.',
          'Sucursales, productos, depósitos y facturación electrónica: no definidos.',
          'Personalizaciones: no incluidas. No está definido si se ofrecerán personalizaciones adicionales.',
        ],
      },
      {
        title: 'PRO',
        items: [
          'Módulos: funcionalidades de BASIC y herramientas avanzadas de gestión comercial y operativa.',
          'Usuarios, sucursales, productos, depósitos y facturación electrónica: no definidos.',
          'Personalizaciones: no definidas.',
        ],
      },
      {
        title: 'ENTERPRISE',
        items: [
          'Módulos: funcionalidades de PRO y capacidades empresariales avanzadas.',
          'Usuarios, productos, depósitos y facturación electrónica: no definidos.',
          'Sucursales: configuración a medida según las necesidades de la organización.',
          'Personalizaciones y desarrollos específicos pueden evaluarse y acordarse individualmente, incluyendo alcance, plazos y costos.',
        ],
      },
    ],
    extra: 'A la fecha, Adalace no ha establecido ni publicado los precios, moneda, impuestos, medios y períodos de facturación, condiciones de renovación, cambios de plan, cancelaciones o eventuales reembolsos. Estas condiciones deberán comunicarse antes de que el cliente confirme la contratación. No se presume una renovación automática. Si se acuerdan pagos y se produce una falta de pago, cualquier limitación o suspensión se regirá por las condiciones informadas al cliente, con aviso razonable y respetando la normativa aplicable. Los límites definitivos y las funcionalidades específicas deberán establecerse y publicarse antes de comercializar cada plan.',
  },
  {
    id: 'obligaciones',
    title: '5. Obligaciones del cliente',
    paragraphs: ['Al utilizar el servicio, el cliente se compromete a:'],
    bullets: [
      'Utilizar la plataforma de manera lícita y de acuerdo con estos términos.',
      'Proporcionar y mantener actualizada la información de su cuenta y organización.',
      'Proteger credenciales, administrar permisos y comunicar incidentes de acceso.',
      'Contar con autorización y una base legítima para cargar y utilizar datos personales y comerciales, e informar a las personas involucradas cuando corresponda.',
      'No intentar acceder sin autorización a cuentas, sistemas o datos, ni vulnerar la seguridad, integridad o disponibilidad del servicio.',
      'No interferir con la plataforma, eludir límites del plan ni usarla para actividades fraudulentas, ilícitas o que afecten a terceros.',
    ],
  },
  {
    id: 'informacion',
    title: '6. Datos e información comercial',
    paragraphs: [
      'El cliente conserva los derechos que tenga sobre la información comercial que carga en Adalace ERP. Esa información no pasa a ser propiedad de Adalace por el solo hecho de almacenarse o procesarse en la plataforma.',
      'El cliente determina qué datos carga, debe contar con las autorizaciones y bases legales necesarias, y es responsable de su exactitud, actualización, pertinencia, permisos de acceso y uso. Adalace presta la tecnología para operar el servicio y trata la información conforme a las instrucciones y acuerdos aplicables; no reemplaza las obligaciones del cliente frente a las personas o entidades cuyos datos administra.',
      'Los datos de registro y administración de cuentas se distinguen de los datos comerciales que el cliente incorpora. El tratamiento de datos personales se describe con más detalle en la',
    ],
    privacyLink: true,
  },
  {
    id: 'disponibilidad',
    title: '7. Disponibilidad y mantenimiento',
    paragraphs: [
      'El acceso al servicio puede interrumpirse o degradarse por tareas de mantenimiento, actualizaciones, fallas técnicas, problemas de conectividad, indisponibilidad de proveedores externos u otras circunstancias fuera del control razonable de Adalace.',
      'Cuando sea posible, procuraremos comunicar con antelación los mantenimientos planificados que puedan afectar significativamente el uso. No se promete disponibilidad permanente ni un nivel de servicio (SLA), salvo que exista un acuerdo específico y formal que lo establezca.',
    ],
  },
  {
    id: 'seguridad',
    title: '8. Seguridad y confidencialidad',
    paragraphs: [
      'Adalace aplica medidas técnicas y organizativas razonables, acordes con las características del servicio, para proteger la información a la que accede al operarlo. El cliente debe proteger sus credenciales, limitar accesos y comunicar cualquier incidente del que tenga conocimiento.',
      'Las partes deben tratar como confidencial la información no pública recibida de la otra parte en el marco del servicio y utilizarla solo para los fines relacionados con éste, salvo autorización, obligación legal o información que legítimamente sea pública. Ninguna medida elimina todos los riesgos ni constituye una garantía de seguridad absoluta.',
    ],
  },
  {
    id: 'propiedad',
    title: '9. Propiedad intelectual',
    paragraphs: [
      'Adalace ERP, su software, código, diseño, textos, marca y componentes propios pertenecen a sus respectivos titulares y están protegidos por las normas de propiedad intelectual aplicables. El acceso al servicio concede únicamente un permiso limitado, no exclusivo y no transferible para utilizar las funciones habilitadas durante la contratación.',
      'Salvo autorización escrita o permiso legal, no se permite copiar, modificar, distribuir, sublicenciar, reproducir o comercializar la plataforma o sus componentes, ni intentar obtener acceso no autorizado a su código o funcionamiento interno.',
      'La información que el cliente carga en el ERP conserva los derechos de su titular y no se convierte en propiedad de Adalace.',
    ],
  },
  {
    id: 'terceros',
    title: '10. Servicios de terceros',
    paragraphs: [
      'Algunas funciones pueden depender de servicios externos y estar sujetas a sus propios términos y políticas. Actualmente, Google OAuth está configurado para autenticación, Resend para correos transaccionales, Vercel para alojar la landing institucional y Cloudflare para gestionar DNS y dominio.',
      'El backend y el frontend de Adalace ERP todavía se ejecutan en un entorno local. A la fecha no hay un proveedor cloud confirmado para el hosting de producción del ERP, su base de datos, el almacenamiento de archivos o las copias de seguridad. La disponibilidad o cambios de servicios de terceros pueden afectar funciones que dependan de ellos.',
    ],
  },
  {
    id: 'responsabilidad',
    title: '11. Limitación de responsabilidad',
    paragraphs: [
      'Adalace no responde por daños que deriven directamente de información incorrecta o de instrucciones del cliente, del uso contrario a estos términos, de accesos que el cliente haya autorizado indebidamente o de servicios de terceros ajenos a su control, en la medida permitida por la normativa aplicable y considerando las circunstancias del caso.',
      'Nada de lo establecido en estos términos excluye o limita responsabilidades que no puedan excluirse o limitarse legalmente, ni restringe derechos irrenunciables de consumidores cuando resulten aplicables. No se establece una exención absoluta ni se alteran las reglas imperativas sobre responsabilidad.',
    ],
  },
  {
    id: 'suspension',
    title: '12. Suspensión y cancelación',
    paragraphs: [
      'El cliente puede solicitar la cancelación de su cuenta mediante los canales de contacto o el procedimiento que se habilite. Las condiciones comerciales aplicables determinarán, cuando corresponda, cuándo se hace efectiva la baja.',
      'Adalace puede suspender o limitar el acceso si resulta razonablemente necesario ante un incumplimiento de estos términos, uso ilícito o abusivo, riesgo para la seguridad o disponibilidad del servicio, requerimiento legal o falta de pago conforme a las condiciones contratadas. Cuando sea posible y adecuado, se informará al cliente y se le dará oportunidad de corregir el incumplimiento.',
      'Se contempla la posibilidad de exportar información comercial y operativa del cliente —como clientes, productos, inventario, ventas, movimientos de stock y registros relacionados— sujeto a las funciones disponibles en el sistema y al plan contratado.',
      'A la fecha no están definidos los datos exportables de cada plan, los formatos, el procedimiento y canal de solicitud, el plazo de procesamiento y entrega, ni la disponibilidad de exportación antes o después de la baja. Tampoco se han definido los períodos de conservación tras la cancelación, el plazo y procedimiento de eliminación definitiva ni la disponibilidad de copias de seguridad después de la baja. Estas condiciones deberán establecerse y comunicarse antes de contratar.',
      'El tratamiento y eliminación de los datos al finalizar el servicio se rigen además por la Política de Privacidad y los acuerdos aplicables. La conservación exigida por ley y la eliminación progresiva de copias de respaldo pueden impedir una eliminación inmediata.',
    ],
  },
  {
    id: 'cambios',
    title: '13. Modificaciones del servicio y de estos términos',
    paragraphs: [
      'Adalace puede actualizar, mejorar o modificar funcionalidades, y actualizar estos términos para reflejar cambios del servicio o de la normativa. Procuraremos comunicar los cambios relevantes por un medio razonable antes de su entrada en vigor cuando corresponda.',
      'Los cambios no eliminan derechos obligatorios ni alteran retroactivamente condiciones comerciales ya acordadas salvo que la ley lo permita. Si el cliente no acepta una modificación, podrá dejar de utilizar el servicio y solicitar la cancelación conforme a las condiciones aplicables.',
    ],
  },
  {
    id: 'ley',
    title: '14. Legislación aplicable y jurisdicción',
    paragraphs: [
      'Estos términos se interpretan de acuerdo con las leyes de la República Argentina, incluidas las normas aplicables de protección de datos personales y defensa del consumidor.',
      'Las controversias se someterán a las autoridades y tribunales que resulten competentes conforme a las normas legales aplicables. Estos términos no fijan una jurisdicción contractual específica ni limitan los derechos de consumidores a acudir a los fueros que la ley determine.',
    ],
  },
  {
    id: 'contacto',
    title: '15. Contacto',
    paragraphs: [
      'Nombre comercial: Adalace. Producto: Adalace ERP. Sitio web:',
      'Para consultas sobre estos términos o el servicio, podés escribir a',
      'Para consultas sobre datos personales, utilizá el correo de privacidad',
      'Adalace opera remotamente desde Argentina. Actualmente no existe una razón social constituida y no se han informado un CUIT ni un domicilio legal.',
    ],
  },
]

export default function TermsPage() {
  useEffect(() => {
    document.documentElement.lang = 'es'
    document.title = 'Términos y Condiciones — Adalace ERP'
  }, [])

  return (
    <>
      <div className="wrap">
        <header className="privacy-top">
          <a className="logo" href="/">adalace<i>.</i></a>
          <div className="terms-top-links">
            <a className="privacy-home" href="/privacy">Política de Privacidad</a>
            <a className="privacy-home" href="/">← Volver al inicio</a>
          </div>
        </header>
      </div>
      <main className="wrap privacy-page">
        <header className="privacy-heading">
          <span className="kind">Adalace ERP · Información legal</span>
          <h1>Términos y<br /><span>Condiciones.</span></h1>
          <p>Condiciones claras para el acceso y uso de la plataforma de gestión empresarial Adalace ERP.</p>
          <p className="privacy-updated">Última actualización: 4 de diciembre de 2026</p>
        </header>

        <div className="privacy-layout">
          <nav className="privacy-index" aria-label="Índice de los términos y condiciones">
            <h2>En esta página</h2>
            <ol>
              {sections.map(({ id, title }) => (
                <li key={id}><a href={`#${id}`}>{title}</a></li>
              ))}
            </ol>
          </nav>

          <div className="privacy-content">
            {sections.map(({ id, title, paragraphs, bullets, groups, extra, privacyLink }) => (
              <section className="privacy-section" id={id} key={id} aria-labelledby={`${id}-title`}>
                <h2 id={`${id}-title`}>{title}</h2>
                {paragraphs?.map((paragraph, index) => (
                  <p key={paragraph}>
                    {paragraph}
                    {privacyLink && index === paragraphs.length - 1 && (
                      <> <a href="/privacy">Política de Privacidad</a>.</>
                    )}
                    {id === 'contacto' && index === 0 && (
                      <> <a href="https://adalace.com.ar">https://adalace.com.ar</a>.</>
                    )}
                    {id === 'contacto' && index === 1 && (
                      <> <a href={`mailto:${config.email}`}>{config.email}</a>.</>
                    )}
                    {id === 'contacto' && index === 2 && (
                      <> <a href={`mailto:${config.privacyEmail}`}>{config.privacyEmail}</a>.</>
                    )}
                  </p>
                ))}
                {bullets && <ul>{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                {groups?.map(({ title: groupTitle, text, items }) => (
                  <div className="privacy-group" key={groupTitle}>
                    <h3>{groupTitle}</h3>
                    {text && <p>{text}</p>}
                    {items && <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>}
                  </div>
                ))}
                {extra && <p>{extra}</p>}
              </section>
            ))}
          </div>
        </div>
      </main>
      <div className="wrap"><Footer t={content.es} /></div>
    </>
  )
}
