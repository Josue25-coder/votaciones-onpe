export type ElectionType = 'presidencial' | 'alcaldía' | 'regional';

export interface Representative {
  name: string;
  position: string;
}

export interface PoliticalParty {
  id: string;
  name: string;
  logo_url: string;
  color: string;
  election_type: ElectionType;
  candidate_president: string;
  candidate_vicepresident?: string;
  proposals: string[];
  representatives: Representative[];
}

const colors = [
  '#1E3A8A', '#059669', '#B91C1C', '#F59E0B', '#8B5CF6',
  '#E11D48', '#0EA5A4', '#0F766E', '#334155', '#D97706',
  '#7C3AED', '#0369A1', '#DC2626', '#065F46', '#7F1D1D',
  '#0EA5A4', '#1E293B', '#2B6CB0', '#9A3412', '#065F46',
  '#0F172A', '#047857', '#C026D3', '#6D28D9', '#065F46',
  '#0EA5A4', '#F97316', '#0EA5A4', '#1D4ED8', '#0EA5A4'
];

export const PARTIES: PoliticalParty[] = [
 {
  id: 'party-01',
  name: 'Alianza para el Progreso',
  logo_url: '/logos/alianza_para_el_progreso.png',
  color: colors[0],
  election_type: 'presidencial',
  candidate_president: 'César Acuña',
  candidate_vicepresident: 'Carmen Omonte',
  proposals: ['Erradicar la pobreza en el Perú', 'Reforma de la Seguridad Ciudadana en el Perú', 'Educación de calidad en el Perú' , 'Salud pública en el Perú:EsSalud para todos' , 'Más empleo formal en el Perú' , 'Lucha contra la corrupción en el Perú'],
  representatives: [
    { name: 'Ana Torres', position: 'Regidora' },
    { name: 'Carlos Ruiz', position: 'Representante' }
  ]
},
{
  id: 'party-02',
  name: 'Fuerza Popular',
  logo_url: '/logos/fuerza_popular.png',
  color: colors[1],
  election_type: 'presidencial',
  candidate_president: 'Keiko Fujimori',
  candidate_vicepresident: 'Luis Galarreta',
  proposals: ['Protegemos decididamente el derecho a la vida desde su concepción', 'Los padres, por obligación y derecho, se encargan de la educación de sus hijos', 'Igualdad ante la ley y rechazo de todo tipo de discriminación' , 'Homenaje y apoyo a la Policia Nacional y Fuerzas Armadas'],
  representatives: [
    { name: 'José Campos', position: 'Regidor' },
    { name: 'María Peña', position: 'Representante' }
  ]
},
{
  id: 'party-03',
  name: 'Acción Popular',
  logo_url: '/logos/accion_popular.png',
  color: colors[2],
  election_type: 'presidencial',
  candidate_president: 'Alfredo Barnechea',
  candidate_vicepresident: 'Marisol Pérez Tello',
  proposals: ['Reforma Laboral', 'Fomento del empleo', 'Reforma del Sistema de Pensiones' , 'Propuestas Legislativas' , 'Crear una nueva Constitución'],
  representatives: [
    { name: 'Elena Rojas', position: 'Regidora' },
    { name: 'Diego Márquez', position: 'Representante' }
  ]
},
{
  id: 'party-04',
  name: 'Partido Morado',
  logo_url: '/logos/partido_morado.png',
  color: colors[3],
  election_type: 'presidencial',
  candidate_president: 'Richard Arce',
  candidate_vicepresident: 'Flor Pablo Medina',
  proposals: ['Aportar y apoyar la renovación positiva de la clase política y del sistema político en el país', 'Defender el sistema democrático, las libertades políticas, económicas y sociales; y los derechos humanos', 'Impulsar un Estado transparente y libre de corrupción'],
  representatives: [
    { name: 'Carla Peña', position: 'Regidora' },
    { name: 'Raúl Díaz', position: 'Representante' }
  ]
},
{
  id: 'party-05',
  name: 'Perú Libre',
  logo_url: '/logos/peru_libre.png',
  color: colors[4],
  election_type: 'presidencial',
  candidate_president: 'Vladimir Cerrón',
  candidate_vicepresident: 'Bertha Rojas',
  proposals: ['Nuevo modelo económico', 'Estatizar las operaciones mineras', 'BCR debe acatar leyes aprobadas por insistencia'],
  representatives: [
    { name: 'Hugo Medina', position: 'Regidor' },
    { name: 'Sofía Castro', position: 'Representante' }
  ]
},
{
  id: 'party-06',
  name: 'Renovación Popular',
  logo_url: '/logos/renovacion_popular.png',
  color: colors[5],
  election_type: 'presidencial',
  candidate_president: 'Rafael López Aliaga',
  candidate_vicepresident: 'Nilda Mendoza',
  proposals: [ 'Disminuir la Pobreza extrema', 'Reduciremos la corrupción y recuperaremos la confianza del pueblo', 'Propiciaremos el desarrollo de las comunidades campesinas y nativas' ],
  representatives: [
    { name: 'Marta Ruiz', position: 'Regidora' },
    { name: 'Pablo Sosa', position: 'Representante' }
  ]
},
{
  id: 'party-07',
  name: 'Podemos Perú',
  logo_url: '/logos/Logo_Podemos_Perú.png',
  color: colors[6],
  election_type: 'presidencial',
  candidate_president: 'José Luna Gálvez',
  candidate_vicepresident: 'Cecilia García',
  proposals: ['Promover la formalización de pequeñas empresas y reducir impuestos para emprendedores.', 'Mejorar la infraestructura educativa y fortalecer la educación técnica', 'Ampliar la cobertura del sistema público y reducir tiempos de espera'],
  representatives: [
    { name: 'Elena Rojas', position: 'Regidora' },
    { name: 'Diego Márquez', position: 'Representante' }
  ]
},
{
  id: 'party-08',
  name: 'País para Todos',
  logo_url: '/logos/pais_para_todos.png',
  color: colors[7],
  election_type: 'presidencial',
  candidate_president: 'Carlos Álvarez',
  candidate_vicepresident: 'Sofía Morales',
  proposals: ['Apoyo a emprendedores, formalización rápida y reducción de impuestos para quienes generen empleo', 'Seguro único nacional y hospitales modernos en provincias', 'Lotes con servicios y créditos para familias jóvenes'],
  representatives: [
    { name: 'Mario Sánchez', position: 'Regidor' }
  ]
},
{
  id: 'party-09',
  name: 'Partido Aprista Peruano',
  logo_url: '/logos/partido_aprista_peruano.png',
  color: colors[8],
  election_type: 'presidencial',
  candidate_president: 'Javier Velázquez Quesquén',
  candidate_vicepresident: 'Mercedes Cabanillas',
  proposals: ['Modernizar la gestión pública con transparencia y eficiencia', 'Promover la unión e integración latinoamericana', 'Combatir la corrupción y reforzar la Policía Nacional'],
  representatives: [
    { name: 'Lucía Gómez', position: 'Representante' }
  ]
},
{
  id: 'party-10',
  name: 'Partido Demócrata Verde',
  logo_url: '/logos/partido_democrata_verde.png',
  color: colors[9],
  election_type: 'presidencial',
  candidate_president: 'Álex Gonzáles',
  candidate_vicepresident: 'Tatiana Escobar',
  proposals: ['Desarrollo económico basado en la iniciativa privada regulada, con recursos distribuidos de forma equitativa y sin descuidar el medio ambiente', 'Salud como derecho integral (física y mental), combinando ciencia moderna y saberes ancestrales', 'Educación ecológica'],
  representatives: [
    { name: 'Fernanda Luna', position: 'Representante' }
  ]
},
{
  id: 'party-11',
  name: 'Unidad y Paz',
  logo_url: '/logos/unidad_y_paz.png',
  color: colors[10],
  election_type: 'presidencial',
  candidate_president: 'Roberto Chiabra',
  candidate_vicepresident: 'María del Pilar Sandoval',
  proposals: ['Libre mercado con responsabilidad social', 'Salud, educación y alimentación de calidad para todos', 'Fortalecer la defensa nacional y la seguridad ciudadana'],
  representatives: [
    { name: 'María Vargas', position: 'Regidora' }
  ]
},
{
  id: 'party-12',
  name: 'Peruanos Unidos: ¡Somos Libres!',
  logo_url: '/logos/peruanos_unidos_somos_libres.png',
  color: colors[11],
  election_type: 'presidencial',
  candidate_president: 'Wolfgang Grozo',
  candidate_vicepresident: 'Clara Meza',
  proposals: ['Desarrollo sostenible y apoyo al emprendimiento', 'Calidad y acceso para todos', 'Gestión ética, eficiente y transparente'],
  representatives: [
    { name: 'Sonia Pérez', position: 'Representante' }
  ]
},
{
  id: 'party-13',
  name: 'Fe en el Perú',
  logo_url: '/logos/fe_en_el_peru.png',
  color: colors[12],
  election_type: 'presidencial',
  candidate_president: 'Phillip Butters',
  candidate_vicepresident: 'Marina Campos',
  proposals: ['Inversión pública y privada con transparencia', 'Honestidad, igualdad y respeto a los derechos humanos', 'Formación cívica y participación de los jóvenes'],
  representatives: [
    { name: 'Claudia Suarez', position: 'Regidora' }
  ]
},
{
  id: 'party-14',
  name: 'Frente Popular Agrícola FIA del Perú (FREPAP)',
  logo_url: '/logos/frepap.png',
  color: colors[13],
  election_type: 'presidencial',
  candidate_president: 'Yhonny Lescano',
  candidate_vicepresident: 'Evelyn Huamán',
  proposals: ['Reducir jornada laboral a 44 horas sin bajar sueldos', 'Apoyo a MYPES y desarrollo agrario‑industrial', 'Sistema único de atención universal'],
  representatives: [
    { name: 'Gregorio Huamán', position: 'Representante' }
  ]
},
{
  id: 'party-15',
  name: 'Salvemos al Perú',
  logo_url: '/logos/salvemos_al_peru.png',
  color: colors[14],
  election_type: 'presidencial',
  candidate_president: 'Antauro Humala',
  candidate_vicepresident: 'Rosa Gutiérrez',
  proposals: ['Reformar justicia y erradicar corrupción', 'Combatir delincuencia y modernizar policías y fuerzas armadas', 'Descentralización y distribución equitativa de la riqueza'],
  representatives: [
    { name: 'Juana Quispe', position: 'Regidora' }
  ]
},
{
  id: 'party-16',
  name: 'Avanza País' ,
  logo_url: '/logos/avanza_pais.png',
  color: colors[15],
  election_type: 'presidencial',
  candidate_president: 'Hernando de Soto',
  candidate_vicepresident: 'Patricia Arévalo',
  proposals: ['Capacitación laboral y creación de nueva clase media joven.', 'Cobertura amplia y mejor infraestructura sanitaria', 'Fortalecer policías y fuerzas armadas'],
  representatives: [
    { name: 'Patricio Cornejo', position: 'Representante' }
  ]
},
{
  id: 'party-17',
  name: 'Juntos por el Perú',
  logo_url: '/logos/juntos_por_el_peru.png',
  color: colors[16],
  election_type: 'presidencial',
  candidate_president: 'Verónika Mendoza',
  candidate_vicepresident: 'Álvaro Campana',
  proposals: ['Inversión privada que respete normas medioambientales y participación comunitaria', 'Nueva Constitución y fortalecimiento de la democracia participativa', 'Educación pública fuerte'],
  representatives: [
    { name: 'Marcos Rojas', position: 'Regidor' }
  ]
},
{
  id: 'party-18',
  name: 'Sí Creo',
  logo_url: '/logos/si_creo.png',
  color: colors[17],
  election_type: 'presidencial',
  candidate_president: 'Alfonso López Chau',
  candidate_vicepresident: 'Marina Ríos',
  proposals: ['Defensa de la vida, la libertad y la dignidad humana como valores fundamentales', 'Seguridad ciudadana y soberanía: combatir el narcotráfico, contrabando, minería/tala ilegales; fortalecer policías y fuerzas armadas', 'Fortalecer el Estado social'],
  representatives: [
    { name: 'Esteban Vega', position: 'Representante' }
  ]
},
{
  id: 'party-31',
  name: 'Partido Senatino',
  logo_url: '/logos/senati.jpg',
  color: colors[13],
  election_type: 'presidencial',
  candidate_president: 'Adrián Alberto Isidro Isidro',
  candidate_vicepresident: 'Sebastián Alessandro Pillaca Pérez',
  proposals: ['Carro propio para los que estudian que estan trabajando', 'Aumento del Sueldo Básico para Estudiantes Trabajadores', 'Remuneracion economica para cada practicante', 'Pasaje Gratis para los Senatinos'],
  representatives: [
    { name: 'Adrián Alberto Isidro Isidro', position: 'Regidor' },
    { name: 'Sebastián Alessandro Pillaca Pérez', position: 'Regidor' },
    { name: 'Josué Elías Chapoñán Condori', position: 'Regidor' },
    { name: 'José Luis Rodríguez Tello', position: 'Regidor' },
  ]
},


  // 🔹 regionales
  {
  id: 'party-21',
  name: 'Movimiento Regional Arequipa, Tradición y Futuro',
  logo_url: '/regional/MovimientoRegionalArequipaTradiciónyFuturo.png',
  color: colors[20],
  election_type: 'regional',
  candidate_president: 'Víctor Hugo Rivera',
  proposals: ['Preservar identidad y tradiciones regionales', 'Modernización del transporte público'],
  representatives: [{ name: 'María Luque', position: 'Representante' }]
},
{
  id: 'party-22',
  name: 'Movimiento Regional Contigo Ancash',
  logo_url: '/regional/Movimiento-Regional-Contigo-Ancash.png',
  color: colors[21],
  election_type: 'regional',
  candidate_president: 'Juan Carlos Morillo Ulloa',
  proposals: ['Talleres de innovación para jóvenes artesanos', 'Embarcaciones limpias para ríos de sierra'],
  representatives: [{ name: 'Rosa Nieves', position: 'Representante' }]
},
{
  id: 'party-23',
  name: 'Movimiento Regional Cajamarca Siempre Verde',
  logo_url: '/regional/MovimientoRegionalCajamarcaSiempreVerde.png',
  color: colors[22],
  election_type: 'regional',
  candidate_president: 'Andrés Vásquez García',
  proposals: ['Ambiente: promover producción forestal, agro‑forestal y silvo‑pastori', 'Educación: capacitar docentes y realizar pasantías internacionales para fortalecer la formación regional'],
  representatives: [{ name: 'Pedro Salas', position: 'Representante' }]
},
{
  id: 'party-24',
  name: 'Movimiento Regional Huancavelica Grande',
  logo_url: '/regional/MovimientoRegionalHuancavelicaGrande.png',
  color: colors[23],
  election_type: 'regional',
  candidate_president: 'César Saldaña Huamán',
  proposals: ['Clínicas móviles y telemedicina', 'Reforestación y cuidado de cuencas'],
  representatives: [{ name: 'Luisa Flores', position: 'Representante' }]
},
{
  id: 'party-25',
  name: 'Movimiento Regional Amazonas Avanza',
  logo_url: '/regional/MovimientoRegionalAmazonasAvanza.png',
  color: colors[24],
  election_type: 'regional',
  candidate_president: 'Gladys Tello Chuquizuta',
  proposals: ['Impulsar rutas seguras por bosques, ríos y sitios arqueológicos, generando empleo local sin afectar el ecosistema', 'Fomentar cultivos sostenibles y producción de frutos amazónicos con valor agregado para exportación'],
  representatives: [{ name: 'Rubén Rojas', position: 'Representante' }]
},
{
  id: 'party-26',
  name: 'Movimiento Regional Cusco Sumaq',
  logo_url: '/regional/MovimientoRegionalCuscoSumaq.png',
  color: colors[25],
  election_type: 'regional',
  candidate_president: 'Félix Acuña Ticona',
  proposals: ['Protección del patrimonio cultural', 'Apoyo al emprendimiento local', 'Programas bilingües (quechua/español) y tecnológicos'],
  representatives: [{ name: 'Carmen Paredes', position: 'Representante' }]
},
{
  id: 'party-27',
  name: 'Movimiento Regional Junín Renace',
  logo_url: '/regional/MovimientoRegionalJunínRenace.png',
  color: colors[26],
  election_type: 'regional',
  candidate_president: 'Luis Samaniego Rojas',
  proposals: ['Crear rutas que unan la sierra, selva y comunidades andinas de Junín para impulsar empleo local', 'Unidades móviles de salud en distritos rurales + telemedicina para reducir brechas'],
  representatives: [{ name: 'Rocío Huerta', position: 'Representante' }]
},
{
  id: 'party-28',
  name: 'Movimiento Regional Piura Fuerte',
  logo_url: '/regional/MovimientoRegionalPiuraFuerte.png',
  color: colors[27],
  election_type: 'regional',
  candidate_president: 'Carlos Távara Polo',
  proposals: ['Construcción de reservorios y mejora de canales de riego para agricultores costeros y de sierra', 'Impulso a productos piuranos (como uva, mango, cacao) con valor agregado para exportar'],
  representatives: [{ name: 'Melina Campos', position: 'Representante' }]
},


  // 🔹 alcaldías
  {
    id: 'party-24',
    name: 'Movimiento Local Unido',
    logo_url: '/alcaldia/movimiento_urbano.png',
    color: colors[23],
    election_type: 'alcaldía',
    candidate_president: 'Raúl Díaz',
    proposals: ['Espacios vecinales verdes: convertir solares abandonados en parques, huertos urbanos y zonas deportivas', 'Red de voluntariado local: jóvenes y adultos colaborando en limpieza, cultura, educación y apoyo a adultos mayores'],
    representatives: [{ name: 'Elena Rojas', position: 'Regidora' }]
  },

  {
  id: 'party-25',
  name: 'Fuerza Vecinal Moderna',
  logo_url: '/alcaldia/fuerza_vecinal.png',
  color: colors[24],
  election_type: 'alcaldía',
  candidate_president: 'María Fernanda López',
  proposals: [
    'Inclusión: garantizar igualdad de género, derechos humanos y respeto a la diversidad',
    'Ambiente: impulsar políticas de conservación y uso responsable de recursos naturales',
    'Economía: promover empleo digno, apoyo a PYMES y desarrollo sostenible.'
  ],
  representatives: [
    { name: 'Carlos Rivera', position: 'Regidor' },
    { name: 'Sofía Gutiérrez', position: 'Regidora' }
  ]
},
{
  id: 'party-26',
  name: 'Alianza por el Progreso Urbano',
  logo_url: '/alcaldia/Alianza_por.png',
  color: colors[25],
  election_type: 'alcaldía',
  candidate_president: 'Jorge Salazar',
  proposals: [
    'Urbanismo: planes de zonificación, parques y vías seguras',
    'Catastro: regularización de terrenos y predios urbanos',
    'Mejoras en el alumbrado y seguridad vial'
  ],
  representatives: [
    { name: 'Patricia Delgado', position: 'Regidora' },
    { name: 'Luis Ortega', position: 'Regidor' }
  ]
},
{
  id: 'party-27',
  name: 'Renovación Barrial',
  logo_url: '/alcaldia/renovacion_barrial.png',
  color: colors[26],
  election_type: 'alcaldía',
  candidate_president: 'Andrés Molina',
  proposals: [
    'Convertir solares sin uso en “micro‑parques” vecinales con huertos urbanos y zonas de juego',
    'Sistema de transporte comunitario con vehículos eléctricos pequeños para barrios con acceso limitado',
    'Crear una “app barrial” donde vecinos puedan reportar averías, proponer mejoras y votar micro‑presupuestos locales'
  ],
  representatives: [
    { name: 'Gabriela Torres', position: 'Regidora' },
    { name: 'Ricardo Pérez', position: 'Regidor' }
  ]
},

];

export default PARTIES;
