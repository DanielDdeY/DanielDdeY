import { lazy } from 'react'
import { UsersRound } from 'lucide-react'
import type { Project, Hotspot, LocalizedText, Flow } from '../../types/project'
import { tx } from './data'
const point = (
  id: string,
  label: LocalizedText,
  techIds: string[],
  explanation: LocalizedText,
  realWorld: LocalizedText,
  flowId?: string,
): Hotspot => ({ id, anchor: id, label, techIds, explanation, realWorld, flowId })
function publishFlow(help: boolean): Flow {
  return {
    id: help ? 'help-write' : 'service-write',
    title: help
      ? tx('Publicar una solicitud de ayuda', 'Post a request for help')
      : tx('Publicar un negocio', 'Post a business'),
    steps: [
      {
        layer: tx('Formulario', 'Form'),
        label: help
          ? tx('Validar la solicitud', 'Validate the request')
          : tx('Validar y clasificar', 'Validate and classify'),
        techId: 'flutter',
        description: help
          ? tx(
              'Flutter comprueba la descripción y el teléfono de contacto antes de enviar la solicitud.',
              'Flutter checks the description and contact number before submitting the request.',
            )
          : tx(
              'El formulario comprueba el título, la información y el precio. El clasificador analiza palabras clave del anuncio.',
              'The form checks the title, description and price. The classifier analyzes keywords in the listing.',
            ),
      },
      {
        layer: tx('Autoría', 'Authorship'),
        label: tx('Identificar al autor', 'Identify the author'),
        techId: 'firebase-auth',
        description: tx(
          'La app reutiliza la sesión disponible. Si falta, puede iniciar una sesión anónima para obtener el identificador del autor.',
          'The app reuses the current session. If needed it can sign in anonymously to obtain the author ID.',
        ),
      },
      {
        layer: tx('Imagen opcional', 'Optional image'),
        label: tx('Subir la foto', 'Upload the photo'),
        techId: 'firebase-storage',
        description: tx(
          'Si hay una foto, se sube antes de guardar la publicación. Si falla la escritura posterior, el repositorio intenta retirar la imagen.',
          'If attached, the photo uploads before the post is saved. If the subsequent write fails, the repository attempts to remove the image.',
        ),
      },
      {
        layer: tx('Escritura', 'Write'),
        label: tx('posts · ' + (help ? 'help' : 'service')),
        techId: 'firestore',
        description: help
          ? tx(
              'El documento incluye la descripción, los cupos y el estado abierto. Las ofertas de otros vecinos se registran en la subcolección helpOffers.',
              'The document includes the description, capacity and open status. Offers from neighbors are stored in the helpOffers subcollection.',
            )
          : tx(
              'Se guardan la categoría, el precio en soles y la modalidad. La venta incluye stock y el servicio puede incluir disponibilidad.',
              'The category, price in soles and mode are saved. Sales include inventory and services may include availability.',
            ),
      },
      {
        layer: tx('Sincronización', 'Synchronization'),
        label: tx('Actualizar Comunidad', 'Refresh Community'),
        techId: 'dart',
        description: tx(
          'El repositorio escucha las publicaciones activas de la categoría mediante snapshots(). Flutter actualiza la lista de los vecinos que tienen esa consulta abierta.',
          'The repository listens for active posts in the category through snapshots(). Flutter updates the list for neighbors watching that query.',
        ),
      },
    ],
  }
}
export const ayniveci: Project = {
  id: 'ayniveci',
  order: 3,
  icon: UsersRound,
  frame: 'phone',
  title: 'AyniVeci',
  tagline: tx(
    'Ayuda vecinal · Equipo de cuatro en una hackatón',
    'Neighborhood support · Four-person hackathon team',
  ),
  repoUrl: 'https://github.com/DanielDdeY/Hackaton-Hello-World/tree/main',
  description: tx(
    'Desarrollamos AyniVeci durante una hackatón. Los cuatro integrantes contribuimos por igual. La app permite pedir favores, ofrecer ayuda y dar a conocer negocios del barrio.',
    'We built AyniVeci during a hackathon, with equal contributions from all four teammates. Neighbors can ask for favors, offer help and promote local businesses.',
  ),
  limits: [
    tx(
      'Recreación visual en web. La app real está hecha en Flutter. Esta maqueta usa datos ficticios y descarta los cambios al salir.',
      'Web recreation of a Flutter app. The demo uses fictional data and discards changes when you leave.',
    ),
    tx(
      'La clasificación de servicios está simplificada. La maqueta no utiliza Firebase, GPS ni WhatsApp. El mapa, la prevención y el botón SOS son informativos. No se envían alertas ni mensajes.',
      'Service classification is simplified. The demo does not use Firebase, GPS or WhatsApp. Maps, prevention and SOS are informational only. No alerts or messages are sent.',
    ),
  ],
  techIds: ['flutter', 'firebase', 'dart', 'firestore', 'firebase-auth', 'firebase-storage'],
  shell: lazy(() => import('./Shell')),
  screens: [
    {
      id: 'community',
      title: tx('Comunidad', 'Community'),
      component: lazy(() => import('./screens/Community')),
      hotspots: [
        point(
          'tabs',
          tx('Pestañas de Comunidad', 'Community tabs'),
          ['flutter', 'dart'],
          tx(
            'Alterna entre favores, servicios, eventos y vecinos. El botón central abre las dos categorías disponibles en la maqueta.',
            'Switch between favors, services, events and neighbors. The center button opens the two post types in this demo.',
          ),
          tx(
            'La interfaz Flutter organiza las cuatro vistas con TabBar y TabBarView. Cada pestaña recibe un repositorio para consultar sus datos.',
            'Flutter uses TabBar and TabBarView to organize four views. Each tab receives a repository to query its data.',
          ),
        ),
        point(
          'feed',
          tx('El muro en tiempo real', 'Live community feed'),
          ['flutter', 'firestore'],
          tx(
            'Prueba a ofrecer ayuda o buscar un negocio. Las respuestas de este ejemplo permanecen en tu navegador.',
            'Offer help or look up a business. Demo responses stay in your browser.',
          ),
          tx(
            'Las consultas de favores y servicios filtran los documentos activos por categoría. Los cambios de Firestore llegan a Flutter mediante flujos de datos.',
            'Favor and service queries filter active documents by category. Firestore updates reach Flutter through data streams.',
          ),
          'help-write',
        ),
      ],
    },
    {
      id: 'help',
      title: tx('Pedir ayuda', 'Ask for help'),
      component: lazy(() => import('./screens/Help')),
      hotspots: [
        point(
          'draft',
          tx('Cupos y recompensas', 'Capacity and rewards'),
          ['dart', 'flutter'],
          tx(
            'Indica cuántas personas necesitas y elige si quieres ofrecer una recompensa propia.',
            'Choose how many people you need and whether to offer your own reward.',
          ),
          tx(
            'HelpPostData crea el favor abierto con cero cupos tomados. Sin recompensa del autor, la app contempla 10 XP y 5 fichas al confirmar la ayuda.',
            'HelpPostData creates an open favor with zero slots taken. Without a personal reward, the app provides 10 XP and 5 coins on confirmation.',
          ),
        ),
        point(
          'send-help',
          tx('Del formulario al muro', 'From form to feed'),
          ['firebase-auth', 'firebase-storage', 'firestore'],
          tx(
            'Publicar añade el ejemplo a Favores. Puedes simular la respuesta de un vecino y confirmar la ayuda.',
            'Posting adds your sample to Favors. You can simulate a neighbor’s response and confirm the help.',
          ),
          tx(
            'El repositorio asocia la publicación al usuario, procesa la foto opcional y guarda el documento en posts. La maqueta omite el acceso a la cuenta y a los archivos.',
            'The repository links the post to its author, processes an optional photo and saves a document in posts. The demo omits account and file access.',
          ),
          'help-write',
        ),
      ],
    },
    {
      id: 'service',
      title: tx('Publicar negocio', 'Post a business'),
      component: lazy(() => import('./screens/Service')),
      hotspots: [
        point(
          'classifier',
          tx('Clasificación por palabras clave', 'Keyword classification'),
          ['dart'],
          tx(
            'Prueba a escribir “Clases de inglés” o “Gasfitería”. El ejemplo muestra una categoría sugerida.',
            'Try typing “English lessons” or “Plumbing”. The demo shows a suggested category.',
          ),
          tx(
            'La app normaliza el título y la descripción, puntúa coincidencias de un diccionario y desempata por prioridad. Si faltan señales, asigna Otros.',
            'The app normalizes title and description, scores dictionary matches and breaks ties by priority. Weak matches fall back to Other.',
          ),
        ),
        point(
          'send-service',
          tx('Ventas y servicios', 'Sales and services'),
          ['dart', 'firestore'],
          tx(
            'Al seleccionar Vender aparece la cantidad disponible. Publica el anuncio y búscalo en Servicios.',
            'Select Sell to enter the available quantity. Post the listing and find it in Services.',
          ),
          tx(
            'La app exige stock entero positivo para ventas y permite horarios opcionales para servicios. Solo guarda los campos de la modalidad elegida.',
            'The app requires positive integer stock for sales and supports optional schedules for services. It saves only the fields for the selected mode.',
          ),
          'service-write',
        ),
      ],
    },
    {
      id: 'home',
      title: tx('Inicio', 'Home'),
      component: lazy(() => import('./screens/Home')),
      hotspots: [
        point(
          'profile',
          tx('Perfil y participación', 'Profile and participation'),
          ['flutter', 'firebase-auth'],
          tx(
            'Valeria es una vecina ficticia de Ate. El icono de notificaciones resume la actividad de esta demostración.',
            'Valeria is a fictional neighbor in Ate. The notification icon summarizes demo activity.',
          ),
          tx(
            'La pantalla combina el perfil, el distrito y estadísticas de participación. La app admite autenticación anónima y acceso con Google.',
            'The home screen combines profile, district and participation statistics. The app supports anonymous and Google sign-in.',
          ),
        ),
      ],
    },
    {
      id: 'pet',
      title: tx('Mi Cuy', 'My guinea pig'),
      component: lazy(() => import('./screens/Pet')),
      hotspots: [
        point(
          'pet',
          tx('La mascota de AyniVeci', 'The AyniVeci mascot'),
          ['flutter', 'dart'],
          tx(
            'Toca a Inti y prueba los accesorios del proyecto. La maqueta conserva la elección durante la visita.',
            'Tap Inti and try the project’s accessories. The demo keeps your choice during this visit.',
          ),
          tx(
            'CuyStage superpone fondo, mascota y accesorio. Flutter escala la posición del gorro con el tamaño del escenario y guarda la selección de forma local.',
            'CuyStage layers the background, pet and accessory. Flutter scales the hat position with the stage and stores the selection locally.',
          ),
        ),
      ],
    },
  ],
  flows: [publishFlow(true), publishFlow(false)],
  tour: [
    {
      screenId: 'community',
      hotspotId: 'tabs',
      text: tx(
        'Comunidad reúne los favores, negocios, eventos y vecinos del barrio.',
        'Community brings together favors, businesses, events and neighbors.',
      ),
    },
    {
      screenId: 'help',
      hotspotId: 'draft',
      text: tx(
        'Una solicitud indica qué se necesita y cuántos vecinos pueden ayudar.',
        'A request explains the task and how many people can help.',
      ),
    },
    {
      screenId: 'help',
      hotspotId: 'send-help',
      text: tx(
        'Al publicar, la app guarda el favor en Firestore y actualiza el muro de los vecinos.',
        'The app saves the favor in Firestore and refreshes the neighborhood feed.',
      ),
    },
    {
      screenId: 'service',
      hotspotId: 'classifier',
      text: tx(
        'El texto del anuncio permite clasificar el negocio automáticamente.',
        'Keywords in a listing help classify a business automatically.',
      ),
    },
    {
      screenId: 'service',
      hotspotId: 'send-service',
      text: tx(
        'La app distingue entre ofrecer un servicio y vender productos con stock.',
        'The app distinguishes services from products with available stock.',
      ),
    },
    {
      screenId: 'home',
      hotspotId: 'profile',
      text: tx(
        'Cada vecino puede consultar su nivel y sus fichas desde Inicio.',
        'Neighbors can check their level and coins on the home screen.',
      ),
    },
    {
      screenId: 'pet',
      hotspotId: 'pet',
      text: tx(
        'La mascota se puede personalizar. Prueba el sombrero clásico y el gorro de fiesta.',
        'Customize the mascot. Try the classic hat and the party hat.',
      ),
    },
  ],
}
