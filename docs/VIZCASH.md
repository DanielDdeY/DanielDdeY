# Vizcash Nacional · alcance de la maqueta

Revisión del código local de la versión 1.1.0, con React 19.2.6. Los nombres de archivo siguientes se refieren al árbol original de Vizcash. La maqueta recrea componentes con datos inventados y conserva el diseño claro de la aplicación. No incluye el inicio de sesión, el perfil, los módulos completos de saldo y gastos, préstamos, metas ni llamadas a servicios externos.

## Registro de un ingreso

- `modules/ingresos/pages/agregar-ingreso-page/AgregarIngresoPage.tsx` recoge el formulario con React Hook Form y Zod y llama a `agregarIngreso` desde `useWallet`.
- `modules/wallet/presentation/context/WalletProvider.tsx` ejecuta `addIncome` con el repositorio y el estado actual.
- `modules/wallet/application/addWalletMovement.ts` delega al repositorio. `domain/repositories/walletRepository.ts` define el contrato. El paso de dominio del diagrama representa esa dependencia de tipos.
- `modules/wallet/infrastructure/walletAlovaRepository.ts` crea el ingreso y actualiza el perfil si existe. El cliente de `core/services/alovaClient.ts` se comunica con la API local de JSON Server. El proveedor vuelve a obtener el resumen después de guardar.
- En este flujo, elegir tarjeta identifica el destino del ingreso. El repositorio no actualiza el saldo de la tarjeta al guardar un ingreso. La maqueta sigue ese comportamiento.

## Otras pantallas

- `modules/dashboard/pages/Dashboard.tsx` usa datos fijos en la tendencia semanal y llama al servicio de dominio para cuatro horizontes. El resumen del repositorio agrega todos los ingresos y gastos disponibles pese al título mensual.
- `modules/proyecciones/presentation/context/ProyeccionesProvider.tsx` delega el cálculo a `application/calcularProyeccion.ts` y al servicio predictivo de dominio. La maqueta limita el cálculo a saldo más ahorro mensual por número de meses, con ajuste interactivo. Las inversiones de ejemplo son independientes de esta simulación.
- `modules/proyecciones/domain/services/inversionService.ts` usa el último rendimiento de cada activo. La maqueta representa un solo periodo y permite añadir activos ficticios.
- `modules/tarjetas/components/CreditLineProgress.tsx` y `domain/services/tarjetaDisplayService.ts` separan el cálculo de la representación. Las tarjetas de ejemplo tienen límites consistentes.

## Revisión del autor

Confirmar si el resumen acumulado bajo el título mensual y el tratamiento de ingresos vinculados a tarjetas son decisiones intencionales. Revisar la selección de puntos y los dos diagramas si el código original cambia. La maqueta solo ofrece ingresos únicos y mensuales, con valores precargados para facilitar el recorrido.
