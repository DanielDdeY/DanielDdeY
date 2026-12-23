import { lazy } from 'react'
import { ChartNoAxesCombined } from 'lucide-react'
import type { Project, Hotspot, LocalizedText } from '../../types/project'
const tx = (es: string, en: string) => ({ es, en })
const point = (
  id: string,
  label: LocalizedText,
  techIds: string[],
  explanation: LocalizedText,
  realWorld: LocalizedText,
  flowId?: string,
): Hotspot => ({ id, anchor: id, label, techIds, explanation, realWorld, flowId })
export const vizcash: Project = {
  id: 'vizcash',
  order: 4,
  title: 'Vizcash Nacional',
  repoUrl: 'https://github.com/DanielDdeY/Vizcash/tree/mango-salado',
  frame: 'browser',
  icon: ChartNoAxesCombined,
  tagline: tx('Gestión de finanzas personales', 'Personal finance management'),
  description: tx(
    'La billetera combina ingresos, gastos y tarjetas en una sola vista. La interfaz delega el registro de ingresos en un caso de uso. Un contrato de TypeScript permite cambiar el repositorio que guarda los datos.',
    'The wallet brings income, expenses and cards together. The interface delegates income registration to a use case. A TypeScript contract makes the storage implementation replaceable.',
  ),
  limits: [
    tx(
      'Al salir de la ficha se descartan los cambios. La aplicación original utiliza una API local con JSON Server.',
      'Changes are discarded when you leave this project. The original app uses a local JSON Server API.',
    ),
    tx(
      'La maqueta simplifica los cálculos y añade un deslizador para explorar escenarios. La aplicación original usa mes y año.',
      'The demo simplifies calculations and adds a scenario slider. The original app uses month and year selectors.',
    ),
  ],
  techIds: [
    'react',
    'typescript',
    'clean-architecture',
    'solid',
    'bootstrap',
    'recharts',
    'react-hook-form',
    'zod',
    'alova',
    'json-server',
  ],
  shell: lazy(() => import('./Shell')),
  screens: [
    {
      id: 'overview',
      title: tx('Resumen', 'Overview'),
      component: lazy(() => import('./screens/Overview')),
      hotspots: [
        point(
          'balance',
          tx('Saldo y tendencia', 'Balance and trend'),
          ['react', 'recharts'],
          tx(
            'El saldo refleja los ingresos que registres en esta sesión.',
            'The balance reflects any income you add in this session.',
          ),
          tx(
            'El saldo procede del perfil. La curva semanal de Recharts y la variación del 2,4 % son ejemplos fijos incluso en el proyecto original.',
            'The balance comes from the profile. The weekly Recharts curve and the 2.4% change are static samples even in the original project.',
          ),
        ),
        point(
          'summary',
          tx('Cómo se calcula el ahorro', 'How savings are calculated'),
          ['typescript', 'alova'],
          tx(
            'El ahorro es la diferencia entre los ingresos y los gastos.',
            'Savings equal income minus expenses.',
          ),
          tx(
            'El repositorio suma todos los registros recibidos. Aunque el encabezado dice «del mes», este cálculo no filtra las fechas.',
            'The repository totals all returned records. Despite the monthly heading, this calculation has no date filter.',
          ),
        ),
        point(
          'horizons',
          tx('Cuatro horizontes', 'Four time horizons'),
          ['react', 'typescript'],
          tx(
            'Cada tarjeta parte del saldo actual y suma el ahorro mensual durante el plazo indicado. Selecciona una para explorar ese escenario sin ajustes.',
            'Each card adds monthly savings to the current balance for the selected period. Select a card to explore its baseline scenario.',
          ),
          tx(
            'Dashboard usa useMemo y llama directamente al servicio de dominio para los plazos de 1, 3, 6 y 12 meses.',
            'Dashboard uses useMemo and calls the domain service directly for 1, 3, 6 and 12 months.',
          ),
        ),
      ],
    },
    {
      id: 'income',
      title: tx('Ingresos', 'Income'),
      component: lazy(() => import('./screens/Income')),
      hotspots: [
        point(
          'amount',
          tx('Validación del ingreso', 'Income validation'),
          ['react-hook-form', 'zod'],
          tx(
            'Prueba un monto positivo y una descripción de al menos tres caracteres.',
            'Try a positive amount and a description of at least three characters.',
          ),
          tx(
            'React Hook Form conecta los campos con un esquema de Zod. Si se selecciona tarjeta, exige una cuenta de destino.',
            'React Hook Form connects fields to a Zod schema. Card payments require a destination account.',
          ),
        ),
        point(
          'save',
          tx('Del formulario al repositorio', 'From form to repository'),
          ['react', 'typescript', 'alova'],
          tx(
            'Guardar actualiza el resumen local. En Vista Arquitectura también abre el flujo.',
            'Saving updates the local summary. Architecture view also opens the flow.',
          ),
          tx(
            'La vista usa agregarIngreso de useWallet. El proveedor invoca addIncome y vuelve a leer la billetera después de guardar.',
            'The view uses agregarIngreso from useWallet. The provider calls addIncome and reloads the wallet after saving.',
          ),
          'save-income',
        ),
      ],
    },
    {
      id: 'forecast',
      title: tx('Proyecciones', 'Projections'),
      component: lazy(() => import('./screens/Forecast')),
      hotspots: [
        point(
          'filter',
          tx('Seleccionar un periodo', 'Choosing a period'),
          ['react', 'typescript'],
          tx(
            'El filtro cambia el horizonte. El deslizador adicional simula un ajuste mensual.',
            'The filter sets a horizon. The extra slider simulates a monthly adjustment.',
          ),
          tx(
            'ProyeccionesProvider conserva los datos cargados y pasa los filtros al caso de uso calcularProyeccion.',
            'ProyeccionesProvider retains the loaded data and passes filters to calcularProyeccion.',
          ),
          'forecast',
        ),
        point(
          'estimate',
          tx('Cómo se obtiene el saldo final', 'How the final balance is calculated'),
          ['typescript'],
          tx(
            'La maqueta suma al saldo inicial el ahorro mensual ajustado multiplicado por el plazo. Cada ingreso único afecta al saldo una vez. Un ingreso mensual también se repite en los meses futuros.',
            'The demo adds adjusted monthly savings times the number of months to the opening balance. One-time income affects the balance once. Monthly income also repeats in future months.',
          ),
          tx(
            'calcularMontoFinal suma los ingresos al saldo, resta gastos y pagos de deudas e incorpora la ganancia o pérdida de las inversiones. La línea de tiempo repite el cálculo para cada cierre de mes.',
            'calcularMontoFinal adds income to the balance, subtracts expenses and debt payments, and includes investment gains or losses. The timeline repeats this calculation for each month-end.',
          ),
          'forecast',
        ),
        point(
          'timeline',
          tx('Evolución del saldo', 'Balance over time'),
          ['typescript'],
          tx(
            'Las barras comparan hasta seis meses de un escenario simplificado.',
            'The bars compare up to six months of a simplified scenario.',
          ),
          tx(
            'El servicio original incorpora reincidencias, préstamos, tarjetas e inversiones. Los movimientos probables pesan un 50 %.',
            'The original service includes recurring transactions, loans, cards and investments. Probable transactions carry a 50% weight.',
          ),
        ),
      ],
    },
    {
      id: 'investments',
      title: tx('Inversiones', 'Investments'),
      component: lazy(() => import('./screens/Investments')),
      hotspots: [
        point(
          'risk',
          tx('Perfil de riesgo', 'Risk profile'),
          ['typescript'],
          tx(
            'La etiqueta resume los últimos rendimientos del ejemplo.',
            'The label summarizes the latest sample returns.',
          ),
          tx(
            'inversionService promedia el último porcentaje de cada activo. Es una regla interna de la aplicación.',
            'inversionService averages the latest percentage of each asset. This is an internal app rule.',
          ),
        ),
        point(
          'assets',
          tx('Ganancia neta', 'Net gain'),
          ['typescript', 'react'],
          tx(
            'Añade un activo ficticio para comparar el capital y el valor actual.',
            'Add a fictional asset to compare principal and current value.',
          ),
          tx(
            'calcularTotalesPortafolio suma los importes y resta el capital invertido del valor actual estático.',
            'calcularTotalesPortafolio sums the amounts and subtracts invested capital from the static current value.',
          ),
        ),
      ],
    },
    {
      id: 'credit',
      title: tx('Tarjetas', 'Cards'),
      component: lazy(() => import('./screens/Credit')),
      hotspots: [
        point(
          'creditLine',
          tx('Distribución de la línea', 'Credit line breakdown'),
          ['typescript', 'react'],
          tx(
            'Alterna entre tarjetas y compara la parte disponible con la utilizada.',
            'Switch cards to compare available and used credit.',
          ),
          tx(
            'CreditLineProgress usa calcularDistribucionLineaCredito. El denominador es el mayor entre límite, suma de ambas partes y cero.',
            'CreditLineProgress uses calcularDistribucionLineaCredito. The denominator is the largest of limit, the sum of both parts and zero.',
          ),
        ),
        point(
          'bank',
          tx('Tarjetas y bancos', 'Cards and banks'),
          ['alova', 'typescript'],
          tx(
            'Cada tarjeta conserva la identidad visual de su banco.',
            'Each card keeps its bank’s color scheme.',
          ),
          tx(
            'El repositorio de la billetera obtiene tarjetas y bancos por separado y relaciona cada tarjeta con su banco mediante el identificador.',
            'The wallet repository loads cards and banks separately, matching each card to its bank by ID.',
          ),
        ),
      ],
    },
  ],
  flows: [
    {
      id: 'save-income',
      title: tx('Guardar ingreso', 'Save income'),
      steps: [
        {
          layer: tx('Presentación', 'Presentation'),
          label: tx('AgregarIngresoPage', 'AgregarIngresoPage'),
          techId: 'zod',
          description: tx(
            'El formulario valida los campos y prepara el ingreso.',
            'The form validates fields and prepares the income record.',
          ),
        },
        {
          layer: tx('Contexto', 'Context'),
          label: tx('useWallet → WalletProvider', 'useWallet → WalletProvider'),
          techId: 'react',
          description: tx(
            'La vista llama a agregarIngreso sin construir una petición HTTP.',
            'The view calls agregarIngreso without building an HTTP request.',
          ),
        },
        {
          layer: tx('Aplicación', 'Application'),
          label: tx('addIncome', 'addIncome'),
          description: tx(
            'El caso de uso delega el ingreso y el resumen actual al repositorio recibido.',
            'The use case passes the income and current overview to the injected repository.',
          ),
        },
        {
          layer: tx('Dominio', 'Domain'),
          label: tx('WalletRepository', 'WalletRepository'),
          techId: 'typescript',
          description: tx(
            'Este contrato define agregarIngreso en tiempo de compilación. No ejecuta otra petición.',
            'This contract defines agregarIngreso at compile time. It does not send another request.',
          ),
        },
        {
          layer: tx('Infraestructura', 'Infrastructure'),
          label: tx('walletAlovaRepository', 'walletAlovaRepository'),
          techId: 'alova',
          description: tx(
            'Envía POST /ingresos y, si hay perfil, PATCH /perfil para actualizar el saldo en JSON Server.',
            'Sends POST /ingresos and, if a profile exists, PATCH /perfil to update the JSON Server balance.',
          ),
        },
        {
          layer: tx('Actualización', 'Refresh'),
          label: tx('getWalletOverview', 'getWalletOverview'),
          techId: 'react',
          description: tx(
            'El proveedor recarga el resumen y React muestra los nuevos importes.',
            'The provider reloads the overview and React shows the new amounts.',
          ),
        },
      ],
    },
    {
      id: 'forecast',
      title: tx('Calcular proyección', 'Calculate projection'),
      steps: [
        {
          layer: tx('Presentación', 'Presentation'),
          label: tx('ProyeccionFiltro', 'ProyeccionFiltro'),
          description: tx(
            'La vista entrega el mes y el año elegidos.',
            'The view supplies the selected month and year.',
          ),
        },
        {
          layer: tx('Aplicación', 'Application'),
          label: tx('calcularProyeccion', 'calcularProyeccion'),
          description: tx(
            'El proveedor utiliza los datos que ya tiene en memoria.',
            'The provider uses the data already in memory.',
          ),
        },
        {
          layer: tx('Dominio', 'Domain'),
          label: tx('calcularProyeccionPredictiva', 'calcularProyeccionPredictiva'),
          description: tx(
            'Calcula los meses hasta el cierre elegido. Aplica la frecuencia de cada movimiento, descuenta deudas y suma el cambio de valor de las inversiones.',
            'Computes the months to the chosen month-end. It applies transaction frequencies, subtracts debt payments and adds the change in investment value.',
          ),
        },
        {
          layer: tx('Dominio', 'Domain'),
          label: tx(
            'calcularLineaTiempo → calcularMetasProyectadas',
            'calcularLineaTiempo → calcularMetasProyectadas',
          ),
          description: tx(
            'Repite el cálculo para cada mes. Para cada meta busca el primer mes en que el avance registrado más el crecimiento positivo del saldo alcanza el objetivo.',
            'Repeats the calculation for every month. For each goal it finds the first month when recorded progress plus positive balance growth reaches the target.',
          ),
        },
        {
          layer: tx('Presentación', 'Presentation'),
          label: tx('ResumenProyeccionCard', 'ResumenProyeccionCard'),
          description: tx(
            'El contexto publica el resultado sin otra consulta de red.',
            'Context exposes the result without another network call.',
          ),
        },
      ],
    },
  ],
  tour: [
    {
      screenId: 'overview',
      hotspotId: 'summary',
      text: tx(
        'Compara los ingresos y gastos. La diferencia es el ahorro neto.',
        'Compare income and expenses. The difference is net savings.',
      ),
    },
    {
      screenId: 'income',
      hotspotId: 'save',
      text: tx(
        'Guarda el ejemplo para ver cómo la vista delega la escritura.',
        'Save the example to see how the view delegates a write.',
      ),
    },
    {
      screenId: 'forecast',
      hotspotId: 'estimate',
      text: tx(
        'Mueve el deslizador y observa cómo cambia el ahorro acumulado al final del plazo.',
        'Move the slider to see how monthly changes add up over the selected period.',
      ),
    },
    {
      screenId: 'investments',
      hotspotId: 'risk',
      text: tx(
        'Compara el capital con el valor actual de los activos.',
        'Compare invested capital with the current asset value.',
      ),
    },
    {
      screenId: 'credit',
      hotspotId: 'creditLine',
      text: tx(
        'Cambia de tarjeta para explorar el crédito disponible y utilizado.',
        'Switch cards to explore available and used credit.',
      ),
    },
  ],
}
