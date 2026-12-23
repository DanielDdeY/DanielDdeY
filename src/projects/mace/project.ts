import { lazy } from 'react'
import { Activity } from 'lucide-react'
import type { Project, Hotspot, LocalizedText, Flow } from '../../types/project'
const tx = (es: string, en: string) => ({ es, en })
const point = (
  id: string,
  label: LocalizedText,
  techIds: string[],
  explanation: LocalizedText,
  realWorld: LocalizedText,
  flowId?: string,
): Hotspot => ({ id, anchor: id, label, techIds, explanation, realWorld, flowId })
function sensorFlow(linux: boolean): Flow {
  const os = linux ? 'Linux' : 'Windows'
  return {
    id: os.toLowerCase(),
    title: tx('De sensor a pantalla · ' + os, 'From sensor to screen · ' + os),
    steps: [
      {
        layer: tx('Origen', 'Source'),
        label: tx('Hardware', 'Hardware'),
        description: tx(
          'El equipo expone contadores y sensores. Cada adaptador puede ofrecer métricas distintas.',
          'Hardware provides counters and sensors. Available metrics vary by adapter.',
        ),
      },
      {
        layer: tx('Capa nativa', 'Native layer'),
        label: linux
          ? tx('Biblioteca de Linux', 'Linux library')
          : tx('DLL de Windows', 'Windows DLL'),
        techId: 'c',
        description: tx(
          'La biblioteca nativa identifica los dispositivos y consulta las fuentes disponibles para cada métrica.',
          'The native library identifies devices and queries the available sources for each metric.',
        ),
      },
      linux
        ? {
            layer: tx('Proveedores', 'Providers'),
            label: tx('/proc · hwmon · RAPL · NVML', '/proc · hwmon · RAPL · NVML'),
            description: tx(
              'CPU y RAM proceden de /proc. La temperatura usa hwmon, la potencia RAPL si hay permisos y las GPU NVIDIA usan NVML.',
              'CPU and RAM come from /proc. Temperature uses hwmon, power uses RAPL if permitted and NVIDIA GPUs use NVML.',
            ),
          }
        : {
            layer: tx('Proveedores', 'Providers'),
            label: tx('Helper LHM · NVML · IGCL', 'LHM helper · NVML · IGCL'),
            techId: 'lhm',
            description: tx(
              'El helper aporta sensores compatibles. La DLL consulta NVML o IGCL según el adaptador y distingue una lectura válida de una ausente.',
              'The helper supplies supported sensors. The DLL queries NVML or IGCL by adapter and distinguishes valid readings from missing ones.',
            ),
          },
      {
        layer: tx('Integración', 'Integration'),
        label: tx('Java FFM', 'Java FFM'),
        techId: 'java',
        description: tx(
          'Java recibe valores y estados por la interfaz de funciones y memoria externas. Los casos de uso preparan el historial y las alertas.',
          'Java receives values and statuses through the Foreign Function & Memory API. Use cases prepare history and alerts.',
        ),
      },
      {
        layer: tx('Presentación', 'Presentation'),
        label: tx('Panel y Micro-HUD', 'Dashboard and Micro-HUD'),
        techId: 'javafx',
        description: tx(
          'JavaFX muestra las lecturas disponibles. Una métrica sin lectura se presenta como N/D y deja un hueco en la gráfica.',
          'JavaFX displays available readings. A missing metric appears as N/A and leaves a gap in the chart.',
        ),
      },
    ],
  }
}
export const mace: Project = {
  id: 'mace',
  order: 1,
  icon: Activity,
  title: 'MACE',
  frame: 'desktop-window',
  repoUrl: 'https://github.com/DanielDdeY/MACE',
  shell: lazy(() => import('./Shell')),
  tagline: tx('Monitor de hardware y gestor de procesos', 'Hardware monitor and process manager'),
  description: tx(
    'MACE conecta una biblioteca nativa en C con Java y JavaFX mediante FFM. Monitoriza CPU, GPU, memoria y procesos en Windows 10/11 x64 y Linux x86_64. La maqueta reproduce la interfaz con datos ficticios, sin acceder al equipo.',
    'MACE connects a native C library to Java and JavaFX via FFM. It monitors CPU, GPU, memory and processes on Windows 10/11 x64 and Linux x86_64. The demo uses fictional data without accessing your device.',
  ),
  techIds: [
    'c',
    'java',
    'javafx',
    'ffm',
    'lhm',
    'pawnio',
    'nvml',
    'igcl',
    'proc',
    'hwmon',
    'rapl',
    'linux',
  ],
  limits: [
    tx(
      'Cuando un sensor no está disponible se muestra N/D. La disponibilidad depende del equipo y de sus proveedores.',
      'Unavailable sensors display N/A. Support depends on the device and its providers.',
    ),
    tx(
      'En Windows, la temperatura y la potencia de CPU requieren el helper LibreHardwareMonitor, sensores compatibles, acceso suficiente y PawnIO operativo.',
      'On Windows, CPU temperature and power require the LibreHardwareMonitor helper, supported sensors, sufficient permissions and a working PawnIO driver.',
    ),
    tx(
      'GPU en Windows. NVIDIA usa NVML, Intel usa IGCL con LHM de respaldo y Radeon usa LHM con límites de cobertura y ámbito de potencia. La potencia de un componente no mide el consumo total del equipo.',
      'On Windows, NVIDIA uses NVML, Intel uses IGCL with LHM fallback and Radeon uses LHM with limited coverage and power scope. Component power does not measure total system consumption.',
    ),
    tx(
      'En Linux los procesos son de solo consulta y la Caja Negra está inactiva. La documentación indica que la validación física del nuevo backend C sigue pendiente.',
      'On Linux, processes are read-only and the black box is inactive. The documentation lists physical validation of the new C backend as pending.',
    ),
    tx(
      'Superposición sobre juegos a pantalla completa — NO VERIFICADO.',
      'Overlay on full-screen games — NOT VERIFIED.',
    ),
  ],
  screens: [
    {
      id: 'home',
      title: tx('Panel Principal', 'Dashboard'),
      component: lazy(() => import('./screens/Home')),
      hotspots: [
        point(
          'device',
          tx('De sensor a pantalla', 'From sensor to screen'),
          ['c', 'java', 'javafx', 'ffm'],
          tx(
            'El selector cambia entre dos equipos ficticios. Abre el flujo del panel para ver el sistema elegido.',
            'Switch between two fictional machines. Open the dashboard flow for the selected system.',
          ),
          tx(
            'La aplicación nativa recoge lecturas por sistema. Java recibe valores y estados por la interfaz FFM y JavaFX actualiza las tarjetas.',
            'The native library collects system readings. Java receives values and status codes via FFM and JavaFX updates the cards.',
          ),
        ),
        point(
          'load',
          tx('Sondeo de CPU y RAM', 'CPU and RAM polling'),
          ['c', 'proc', 'java'],
          tx(
            'Los medidores y las gráficas comparten la misma muestra. El reloj permite pausar la simulación.',
            'Meters and charts share a sample. Use the clock to pause the simulation.',
          ),
          tx(
            'En Windows el uso de CPU se obtiene con GetSystemTimes. En Linux, C consulta /proc/stat y /proc/meminfo. El uso de CPU no depende del sensor térmico.',
            'Windows uses GetSystemTimes for CPU usage. On Linux, C reads /proc/stat and /proc/meminfo. CPU utilization is independent of temperature sensors.',
          ),
        ),
        point(
          'missing',
          tx('Por qué aparece N/D', 'Why N/A appears'),
          ['igcl', 'lhm', 'nvml'],
          tx(
            'La GPU integrada aparece en el inventario aunque falte su temperatura. N/D significa que no hay una lectura válida.',
            'Integrated graphics appear in the inventory even when their temperature is missing. N/A means there is no valid reading.',
          ),
          tx(
            'Cada métrica tiene su propio estado. Si una GPU carece de sensor independiente, MACE evita atribuirle el valor de otro dispositivo o inventar un cero.',
            'Each metric has a status. When a GPU lacks a dedicated sensor, MACE avoids borrowing a reading from another component or inventing a zero.',
          ),
        ),
      ],
    },
    {
      id: 'cpu',
      title: tx('CPU', 'CPU'),
      component: lazy(() => import('./screens/Cpu')),
      hotspots: [
        point(
          'helper',
          tx('Sensores y recuperación del helper', 'Sensors and helper recovery'),
          ['lhm', 'pawnio', 'hwmon', 'rapl'],
          tx(
            'En Windows, simula una desconexión y recupera las lecturas. El uso de CPU sigue disponible. En Linux se ilustra una restricción de acceso a RAPL.',
            'On Windows, simulate a disconnect and recovery. CPU usage remains visible. Linux illustrates restricted RAPL access.',
          ),
          tx(
            'La DLL gestiona automáticamente el cierre y la recuperación de su propio helper de LibreHardwareMonitor. El helper envía muestras por una tubería privada. Linux usa hwmon y RAPL sin ese helper.',
            'The DLL automatically shuts down and recovers its own LibreHardwareMonitor helper. The helper sends samples over a private pipe. Linux uses hwmon and RAPL without that helper.',
          ),
        ),
      ],
    },
    {
      id: 'gpu',
      title: tx('GPU', 'GPU'),
      component: lazy(() => import('./screens/Gpu')),
      hotspots: [
        point(
          'provider',
          tx('Proveedores por adaptador', 'Per-adapter providers'),
          ['nvml', 'igcl', 'lhm'],
          tx(
            'Cada tarjeta representa un adaptador. La potencia de un componente no equivale al consumo total del equipo.',
            'Each card represents one adapter. Component power is not total system power.',
          ),
          tx(
            'En Windows se usa NVML para NVIDIA, IGCL con respaldo de LHM para Intel y LHM para Radeon. En la RX 5500 XT validada, la potencia cubre el chip, con límites de modelo y controlador. En Linux se usa NVML para NVIDIA.',
            'Windows uses NVML for NVIDIA, IGCL with LHM fallback for Intel and LHM for Radeon. On the tested RX 5500 XT, power covers the chip, subject to model and driver limits. Linux uses NVML for NVIDIA.',
          ),
        ),
      ],
    },
    {
      id: 'ram',
      title: tx('RAM', 'RAM'),
      component: lazy(() => import('./screens/Ram')),
      hotspots: [
        point(
          'ram',
          tx('Memoria del sistema', 'System memory'),
          ['c', 'proc'],
          tx(
            'El panel separa memoria física, utilizada y disponible. El medidor indica qué porcentaje está en uso.',
            'The panel separates total, used and available memory. The gauge shows the share in use.',
          ),
          tx(
            'Sumar la memoria de los procesos mostrados puede omitir servicios y contar páginas compartidas varias veces. MACE obtiene la memoria del equipo por separado.',
            'Adding process memory can omit services and count shared pages multiple times. MACE reads system memory separately.',
          ),
        ),
      ],
    },
    {
      id: 'processes',
      title: tx('Procesos', 'Processes'),
      component: lazy(() => import('./screens/Processes')),
      hotspots: [
        point(
          'end',
          tx('Finalización con confirmación', 'Confirming termination'),
          ['java', 'javafx', 'c'],
          tx(
            'Busca un programa por nombre o PID. En Windows debes confirmar para quitar la fila de la maqueta. En Linux solo se puede consultar.',
            'Find an app by name or PID. Windows asks for confirmation before removing a sample row. The Linux list is read-only.',
          ),
          tx(
            'Una alerta nunca cierra un programa del usuario. Solo una decisión explícita permite solicitar la finalización. El sistema operativo puede denegarla.',
            'Alerts never close user programs. A termination request requires an explicit decision. The operating system can deny it.',
          ),
          'terminate',
        ),
      ],
    },
    {
      id: 'history',
      title: tx('Historial', 'History'),
      component: lazy(() => import('./screens/History')),
      hotspots: [
        point(
          'series',
          tx('Ventana de 30 sondeos', '30-sample window'),
          ['java', 'javafx'],
          tx(
            'Pausa las lecturas y compara temperaturas y porcentajes. Cambia la GPU para consultar sus sensores.',
            'Pause readings and compare temperatures and percentages. Switch GPUs to inspect their sensors.',
          ),
          tx(
            'El historial de métricas conserva hasta 30 sondeos. Una lectura inexistente deja un hueco. El registro persistente de la Caja Negra se gestiona por separado.',
            'Metric history keeps up to 30 samples. Missing readings leave gaps. Persistent black box records are handled separately.',
          ),
        ),
      ],
    },
    {
      id: 'alerts',
      title: tx('Alertas', 'Alerts'),
      component: lazy(() => import('./screens/Alerts')),
      hotspots: [
        point(
          'alerts',
          tx('Alertas informativas', 'Informational alerts'),
          ['java', 'javafx'],
          tx(
            'En Windows, la ventana de frozen-app.exe no responde. Si confirmas su cierre en Procesos, desaparece el aviso.',
            'On Windows, frozen-app.exe is unresponsive. Confirm its removal in Processes to clear the alert.',
          ),
          tx(
            'MACE evalúa señales térmicas, ventanas sin respuesta y posibles fugas de memoria. La alerta permite investigar antes de actuar.',
            'MACE evaluates thermal readings, unresponsive windows and possible memory leaks. Alerts let the user investigate before taking action.',
          ),
        ),
      ],
    },
    {
      id: 'blackbox',
      title: tx('Caja Negra', 'Black box'),
      component: lazy(() => import('./screens/Blackbox')),
      hotspots: [
        point(
          'events',
          tx('Sesiones y eventos locales', 'Local sessions and events'),
          ['java', 'c'],
          tx(
            'En Windows puedes filtrar los eventos de ejemplo. Los cambios de la maqueta solo viven en memoria.',
            'Windows lets you filter sample events. Demo changes stay in memory only.',
          ),
          tx(
            'La Caja Negra guarda registros locales por sesión para revisar lecturas, procesos y avisos. En la versión Linux documentada no hay persistencia de Caja Negra.',
            'The black box stores local session records to review readings, processes and alerts. The documented Linux version has no persistent black box.',
          ),
        ),
      ],
    },
    {
      id: 'hud',
      title: tx('Micro-HUD', 'Micro-HUD'),
      component: lazy(() => import('./screens/Hud')),
      hotspots: [
        point(
          'hud',
          tx('Ventana flotante de escritorio', 'Floating desktop window'),
          ['javafx', 'java'],
          tx(
            'Elige métricas, ajusta la opacidad y mueve la ventana por el borde superior o con las flechas.',
            'Pick metrics, adjust opacity and move the window using its top edge or arrow keys.',
          ),
          tx(
            'El Micro-HUD de JavaFX reutiliza las lecturas del monitor y se superpone al escritorio. Su uso sobre juegos a pantalla completa permanece NO VERIFICADO.',
            'The JavaFX Micro-HUD reuses the monitor readings and overlays the desktop. Full-screen game overlays remain NOT VERIFIED.',
          ),
        ),
      ],
    },
  ],
  flows: [
    sensorFlow(false),
    sensorFlow(true),
    {
      id: 'terminate',
      title: tx('Finalización manual en Windows', 'Manual termination on Windows'),
      steps: [
        {
          techId: 'javafx',
          layer: tx('Decisión', 'Decision'),
          label: tx('Confirmar el proceso', 'Confirm the process'),
          description: tx(
            'El diálogo muestra el nombre y el PID. Cancelar conserva el proceso.',
            'The dialog shows the name and PID. Cancelling leaves the process running.',
          ),
        },
        {
          techId: 'java',
          layer: tx('Caso de uso', 'Use case'),
          label: tx('Solicitud explícita', 'Explicit request'),
          description: tx(
            'La acción se solicita después de la confirmación. Una alerta por sí sola nunca la ejecuta.',
            'The action is requested after confirmation. An alert alone never triggers it.',
          ),
        },
        {
          techId: 'c',
          layer: tx('Sistema operativo', 'Operating system'),
          label: tx('Resultado de Windows', 'Windows result'),
          description: tx(
            'El sistema puede denegar el cierre. La maqueta solo modifica su lista de ejemplo.',
            'The OS may deny termination. The demo only changes its own sample list.',
          ),
        },
      ],
    },
  ],
  tour: [
    {
      screenId: 'home',
      hotspotId: 'load',
      text: tx(
        'CPU y RAM comparten un reloj de sondeo. Puedes pausar las lecturas.',
        'CPU and RAM share a sampling clock. You can pause the readings.',
      ),
    },
    {
      screenId: 'home',
      hotspotId: 'missing',
      text: tx(
        'Una GPU puede estar presente sin ofrecer todos sus sensores. N/D evita mostrar un cero falso.',
        'A detected GPU may lack sensors. N/A prevents misleading zero readings.',
      ),
    },
    {
      screenId: 'cpu',
      hotspotId: 'helper',
      text: tx(
        'En Windows, el helper aporta temperatura y potencia. Linux consulta hwmon y RAPL.',
        'Windows uses a helper for temperature and power. Linux reads hwmon and RAPL.',
      ),
    },
    {
      screenId: 'history',
      hotspotId: 'series',
      text: tx(
        'Las gráficas muestran los últimos 30 sondeos y dejan huecos cuando falta una lectura.',
        'Charts show the last 30 samples and leave gaps when data is unavailable.',
      ),
    },
    {
      screenId: 'alerts',
      hotspotId: 'alerts',
      text: tx(
        'Las alertas avisan al usuario y dejan la decisión en sus manos.',
        'Alerts inform the user and leave the decision to them.',
      ),
    },
    {
      screenId: 'processes',
      hotspotId: 'end',
      text: tx(
        'Windows exige confirmación para finalizar un proceso. En Linux la tabla es de solo consulta.',
        'Windows requires confirmation to end a process. The Linux table is read-only.',
      ),
    },
    {
      screenId: 'blackbox',
      hotspotId: 'events',
      text: tx(
        'La Caja Negra conserva eventos locales en Windows. En Linux está inactiva.',
        'The black box saves local events on Windows. It is inactive on Linux.',
      ),
    },
    {
      screenId: 'hud',
      hotspotId: 'hud',
      text: tx(
        'El Micro-HUD reúne las lecturas elegidas en una ventana compacta de escritorio.',
        'The Micro-HUD brings selected readings into a compact desktop window.',
      ),
    },
  ],
}
