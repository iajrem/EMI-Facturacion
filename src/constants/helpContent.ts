export const HELP_CONTENT: { [key: string]: { title: string, content: string } } = {
  uvt: {
    title: "Valor UVT 2026",
    content: "La Unidad de Valor Tributario (UVT) estandariza los valores tributarios en Colombia. Para 2026 es de $52.374 y se usa para los rangos de la Retención en la Fuente y los topes de deducciones."
  },
  cutoff: {
    title: "Día de Corte",
    content: "Es el día del mes en el que se cierra la contabilidad de tus turnos. Los registros posteriores a esta fecha se contabilizarán en el siguiente periodo de pago."
  },
  dependents: {
    title: "Dependientes",
    content: "De acuerdo con el Estatuto Tributario, puedes deducir el 10% de tus ingresos brutos (hasta un máximo de 32 UVT mensuales) si tienes personas a cargo (hijos menores, cónyuge o padres con dependencia económica)."
  },
  nightShift: {
    title: "Inicio Hora Nocturna",
    content: "En Colombia, el recargo nocturno inicia a las 7:00 PM (19:00). Este parámetro ajusta el cálculo de tus horas nocturnas en la bitácora y extractos."
  },
  prepagada: {
    title: "Medicina Prepagada",
    content: "Los pagos realizados a medicina prepagada o seguros de salud son deducibles de la base de Retención en la Fuente, con un límite máximo de 16 UVT mensuales."
  },
  interesesVivienda: {
    title: "Intereses de Vivienda",
    content: "Los intereses pagados por créditos hipotecarios o leasing habitacional para adquisición de vivienda son deducibles hasta un máximo de 100 UVT mensuales."
  },
  pensionVoluntaria: {
    title: "Pensión Voluntaria / AFC",
    content: "Los aportes a fondos de pensiones voluntarias o cuentas AFC no forman parte de la base gravable, siempre que no superen el 30% del ingreso laboral y no excedan las 3.800 UVT anuales."
  },
  avgBilling: {
    title: "Promedio Facturado y Cortes",
    content: "• Primas (Art. 306 CST): Se calculan cada semestre (Ene-Jun y Jul-Dic) únicamente con lo reportado en esos 6 meses: cada mes causa el 8,33% (bruto / 12) y el acumulado semestral equivale a la suma reportada del semestre / 12 (es decir, promedio de los 6 meses × 0,5 al completar el semestre).\n• Vacaciones: Se calculan sobre el promedio de los últimos 12 meses (o desde el último reinicio). Si ya recibiste tus vacaciones, usa el botón 'Reiniciar Ciclo' para comenzar un nuevo cálculo desde cero."
  },
  ibcMinimo: {
    title: "Aportar sobre el Mínimo",
    content: "Si activas esta opción, tus deducciones de Salud y Pensión se calcularán sobre el Salario Mínimo (SMMLV), independientemente de si ganas más. Esto aumenta tu neto mensual pero reduce tus aportes a seguridad social."
  },
  retefuente: {
    title: "Retención en la Fuente (Art. 383)",
    content: "Se calcula con el procedimiento 1 de la DIAN:\n1. Bruto del mes.\n2. Se restan salud, pensión y fondo de solidaridad.\n3. Se resta el 25% como renta exenta.\n4. El resultado se pasa a UVT ($52.374).\n5. Se aplica la tabla: menos de 95 UVT no paga; desde ahí 19%, 28%, 33%, 35%, 37% y 39% sobre el exceso de cada rango.\n6. Se redondea a miles, igual que el desprendible.\nEn la práctica, empieza a aparecer con ingresos brutos mayores a ~$7,3 millones mensuales. También puedes fijar un porcentaje manual."
  }
};
