import { useEffect } from 'react'
import { config } from '../config.js'
import { content } from '../data/content.js'
import Footer from './Footer.jsx'

const sections = [
  {
    id: 'alcance',
    title: '1. Introducción y alcance',
    paragraphs: [
      'Esta Política de Privacidad explica cómo Adalace ERP trata los datos personales y la información que se utiliza al acceder o utilizar la plataforma y sus sitios relacionados. Se aplica a usuarios de la plataforma, personas que se ponen en contacto con nosotros y personas cuyos datos son cargados por nuestros clientes.',
      'La plataforma está dirigida a empresas y organizaciones. El cliente que contrata el servicio administra su cuenta y decide qué información comercial carga y quiénes pueden acceder a ella. Esta política distingue ese contenido de los datos personales de las personas usuarias de Adalace ERP.',
    ],
  },
  {
    id: 'responsable',
    title: '2. Responsable del tratamiento',
    paragraphs: [
      'El responsable del tratamiento se identifica públicamente como Adalace, denominación de la plataforma.',
      'Adalace es una denominación comercial y actualmente no existe una razón social constituida. La operación se realiza de forma remota desde Argentina; no se ha informado un CUIT ni un domicilio legal del responsable.',
    ],
  },
  {
    id: 'datos',
    title: '3. Información que recopilamos',
    groups: [
      {
        title: 'Datos de registro y perfil',
        text: 'Datos que la persona usuaria proporciona al crear o administrar una cuenta, como nombre, dirección de correo electrónico, datos de perfil, preferencias y datos necesarios para gestionar el acceso.',
      },
      {
        title: 'Autenticación con Google',
        text: 'Si se elige iniciar sesión mediante Google OAuth 2.0, recibimos de Google los datos autorizados para la autenticación, que pueden incluir nombre, correo electrónico y foto de perfil. Google procesa esos datos de acuerdo con sus propias políticas y los permisos solicitados.',
      },
      {
        title: 'Datos técnicos y actividad',
        text: 'Al utilizar el servicio pueden generarse datos técnicos como dirección IP, tipo de navegador o dispositivo, fechas y horas de acceso, eventos de actividad y registros de errores. Se utilizan para operar el servicio, diagnosticar problemas y prevenir abusos. El endpoint de contacto del sitio también procesa la IP para limitar envíos abusivos.',
      },
      {
        title: 'Información comercial cargada en el ERP',
        text: 'El cliente puede incorporar información sobre sus clientes y proveedores, productos, inventario, ventas y movimientos financieros, además de otros datos necesarios para utilizar los módulos contratados. Esa información corresponde a la actividad del cliente y no constituye, por defecto, información de perfil del usuario de Adalace.',
      },
      {
        title: 'Mensajes de contacto',
        text: 'Si alguien utiliza el formulario del sitio, recibimos su nombre, correo electrónico y mensaje para responder la consulta y dar seguimiento.',
      },
    ],
  },
  {
    id: 'finalidades',
    title: '4. Para qué usamos la información',
    bullets: [
      'Crear y administrar cuentas, autenticar usuarios y brindar acceso a las funciones de Adalace ERP.',
      'Operar, mantener y mejorar la plataforma, atender solicitudes y prestar soporte.',
      'Enviar comunicaciones operativas relacionadas con la cuenta o el servicio, y responder consultas recibidas por los canales de contacto.',
      'Proteger la disponibilidad y el uso adecuado del servicio, detectar errores, investigar incidentes y prevenir fraude o abuso.',
      'Cumplir obligaciones legales y resolver reclamos o controversias.',
    ],
  },
  {
    id: 'terceros',
    title: '5. Servicios de terceros',
    paragraphs: [
      'Para prestar determinadas funciones podemos utilizar proveedores que procesan información siguiendo instrucciones relacionadas con el servicio. Los proveedores y sus condiciones pueden cambiar si cambia la arquitectura.',
    ],
    groups: [
      {
        title: 'Google',
        text: 'Google OAuth 2.0 se utiliza para autenticar a quienes eligen iniciar sesión con Google. Google puede tratar los datos de autenticación conforme a sus políticas de privacidad. El sitio también solicita tipografías de Google Fonts; al cargarlas, el navegador puede transmitir a Google información técnica de la solicitud.',
      },
      {
        title: 'Resend',
        text: 'El sitio utiliza Resend para enviar por correo electrónico los mensajes del formulario de contacto. Para ello se transmiten al proveedor los datos necesarios para entregar el mensaje.',
      },
      {
        title: 'Sitio institucional y gestión del dominio',
        text: 'Vercel aloja la landing institucional. Cloudflare gestiona el DNS y el dominio. Estos proveedores pueden tratar los datos técnicos necesarios para prestar esas funciones; no alojan por ese motivo la información comercial del ERP.',
      },
      {
        title: 'Infraestructura de Adalace ERP',
        text: 'El backend y el frontend del ERP todavía se ejecutan en un entorno local. No hay un proveedor cloud confirmado para su alojamiento, base de datos, almacenamiento de archivos ni copias de seguridad. Las ubicaciones o regiones específicas de procesamiento de los servicios externos mencionados en esta sección no están confirmadas.',
      },
    ],
  },
  {
    id: 'seguridad',
    title: '6. Seguridad de la información',
    paragraphs: [
      'Aplicamos medidas técnicas y organizativas destinadas a proteger la información contra acceso, alteración, divulgación o destrucción no autorizados, de acuerdo con las características del servicio. Ningún sistema de transmisión o almacenamiento puede considerarse completamente libre de riesgos; por eso no se garantiza seguridad absoluta.',
      'Las personas usuarias deben mantener la confidencialidad de sus credenciales y avisarnos si detectan un uso no autorizado de su cuenta.',
    ],
  },
  {
    id: 'conservacion',
    title: '7. Conservación y eliminación',
    paragraphs: [
      'Conservamos los datos personales durante el tiempo necesario para prestar el servicio, mantener la cuenta, atender solicitudes y cumplir obligaciones legales. Cuando dejan de ser necesarios, se eliminan o se disocian, salvo que su conservación sea exigida o permitida por ley.',
      'La información comercial del ERP se conserva mientras la cuenta del cliente esté activa o según las instrucciones acordadas con el cliente. Al finalizar el servicio, el cliente puede solicitar su eliminación; ciertos datos podrían mantenerse durante el plazo requerido para cumplir obligaciones legales, resolver reclamos o completar la eliminación segura de copias de respaldo.',
    ],
  },
  {
    id: 'comparticion',
    title: '8. Compartición de información',
    paragraphs: [
      'No vendemos datos personales. Podemos compartir la información necesaria con los proveedores descritos en esta política para operar las funciones solicitadas, con autoridades cuando exista una obligación legal válida, o cuando resulte necesario para proteger derechos, seguridad e integridad del servicio.',
      'El contenido comercial cargado en el ERP puede ser accesible para las personas autorizadas por el cliente y para el personal que necesite acceder a él para prestar soporte u operar el servicio. Su tratamiento por Adalace se limita a los fines de prestación y mantenimiento del servicio y a lo previsto en las instrucciones y acuerdos aplicables.',
    ],
  },
  {
    id: 'derechos',
    title: '9. Derechos de las personas titulares',
    paragraphs: [
      'De acuerdo con la Ley 25.326 de Protección de los Datos Personales, las personas titulares pueden solicitar acceso a sus datos, su rectificación o actualización y, cuando corresponda, su supresión. También pueden retirar un consentimiento cuando el tratamiento se base en él, sin afectar la licitud del tratamiento previo.',
      'Para ejercer estos derechos, escribí a nuestro correo de contacto e indicá el derecho que querés ejercer y la información necesaria para verificar tu identidad. Responderemos dentro de los plazos y bajo las condiciones establecidos por la normativa aplicable.',
      'La Agencia de Acceso a la Información Pública (AAIP), autoridad de aplicación de la Ley 25.326, recibe denuncias y reclamos relacionados con la protección de datos personales.',
    ],
  },
  {
    id: 'datos-clientes',
    title: '10. Información comercial cargada por los clientes',
    paragraphs: [
      'El cliente es responsable de la legitimidad, exactitud, actualización y pertinencia de la información que carga en el ERP, así como de contar con las bases legales y, cuando corresponda, los consentimientos necesarios para recopilarla y utilizarla.',
      'El cliente también debe informar a las personas pertinentes sobre el tratamiento que realiza, asignar permisos adecuados a sus usuarios y atender los derechos que esas personas ejerzan respecto de la información bajo su control. Adalace trata ese contenido para prestar y mantener el servicio conforme a las instrucciones y acuerdos aplicables.',
    ],
  },
  {
    id: 'cambios',
    title: '11. Modificaciones de esta política',
    paragraphs: [
      'Podemos actualizar esta política para reflejar cambios en el servicio, en la forma de tratar la información o en la normativa aplicable. Publicaremos la versión vigente en esta página e indicaremos su fecha de última actualización. Si un cambio requiere una comunicación adicional conforme a la ley, la realizaremos por un medio apropiado.',
    ],
  },
  {
    id: 'contacto',
    title: '12. Contacto',
    paragraphs: [
      'Para consultas sobre esta política o sobre el tratamiento de datos personales, podés escribirnos a',
    ],
  },
]

export default function PrivacyPage() {
  useEffect(() => {
    document.documentElement.lang = 'es'
    document.title = 'Política de Privacidad — adalace'
  }, [])

  return (
    <>
      <div className="wrap">
        <header className="privacy-top">
          <a className="logo" href="/">adalace<i>.</i></a>
          <a className="privacy-home" href="/">← Volver al inicio</a>
        </header>
      </div>
      <main className="wrap privacy-page">
        <header className="privacy-heading">
          <span className="kind">Adalace ERP · Información legal</span>
          <h1>Política de<br /><span>Privacidad.</span></h1>
          <p>En esta página explicamos de forma clara qué información se trata al utilizar Adalace ERP y cómo se gestiona.</p>
          <p className="privacy-updated">Última actualización: 4 de diciembre de 2026</p>
        </header>

        <div className="privacy-layout">
          <nav className="privacy-index" aria-label="Índice de la política de privacidad">
            <h2>En esta página</h2>
            <ol>
              {sections.map(({ id, title }) => (
                <li key={id}><a href={`#${id}`}>{title}</a></li>
              ))}
            </ol>
          </nav>

          <div className="privacy-content">
            {sections.map(({ id, title, paragraphs, bullets, groups }) => (
              <section className="privacy-section" id={id} key={id} aria-labelledby={`${id}-title`}>
                <h2 id={`${id}-title`}>{title}</h2>
                {paragraphs?.map((paragraph, index) => (
                  <p key={paragraph}>
                    {paragraph}
                    {id === 'derechos' && index === 1 && (
                      <> <a href={`mailto:${config.privacyEmail}`}>{config.privacyEmail}</a>.</>
                    )}
                    {id === 'contacto' && index === 0 && (
                      <> <a href={`mailto:${config.privacyEmail}`}>{config.privacyEmail}</a>.</>
                    )}
                  </p>
                ))}
                {bullets && (
                  <ul>{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                )}
                {groups?.map(({ title: groupTitle, text }) => (
                  <div className="privacy-group" key={groupTitle}>
                    <h3>{groupTitle}</h3>
                    <p>{text}</p>
                  </div>
                ))}
              </section>
            ))}
          </div>
        </div>
      </main>
      <div className="wrap"><Footer t={content.es} /></div>
    </>
  )
}
