export type Motorcycle = { id: string; brand: string; model: string; cc: number; price: number; category: string; features: string; available: boolean };
export const motorcycles: Motorcycle[] = [
  { id: 'mt03', brand: 'Yamaha', model: 'MT-03', cc: 321, price: 31500000, category: 'Naked', features: 'Motor bicilíndrico · ABS · Iluminación LED', available: true },
  { id: 'cb125', brand: 'Honda', model: 'CB125F', cc: 125, price: 8500000, category: 'Urbana', features: 'Motor monocilíndrico · Caja de 5 velocidades', available: true },
  { id: 'gixxer', brand: 'Suzuki', model: 'Gixxer 150', cc: 155, price: 11500000, category: 'Naked', features: 'Inyección electrónica · Diseño deportivo', available: true },
  { id: 'pulsar', brand: 'Bajaj', model: 'Pulsar NS200', cc: 200, price: 14500000, category: 'Naked', features: 'Refrigeración líquida · Caja de 6 velocidades', available: true },
  { id: 'akt', brand: 'AKT', model: 'NKD 125', cc: 125, price: 5500000, category: 'Urbana', features: 'Motor monocilíndrico · Bajo consumo', available: true },
  { id: 'ntorq', brand: 'TVS', model: 'Ntorq 125', cc: 125, price: 9500000, category: 'Scooter', features: 'Transmisión automática · Almacenamiento bajo el asiento', available: true },
  { id: 'ninja', brand: 'Kawasaki', model: 'Ninja 400', cc: 399, price: 38000000, category: 'Deportiva', features: 'Motor bicilíndrico · ABS · Carenado deportivo', available: false },
  { id: 'ktm', brand: 'KTM', model: '390 Adventure', cc: 373, price: 36000000, category: 'Adventure', features: 'ABS · Suspensión de largo recorrido', available: true },
  { id: 'xtz', brand: 'Yamaha', model: 'XTZ 150', cc: 149, price: 13500000, category: 'Doble propósito', features: 'Inyección electrónica · Suspensión de largo recorrido', available: true },
  { id: 'versys', brand: 'Kawasaki', model: 'Versys 650', cc: 649, price: 52000000, category: 'Touring', features: 'Motor bicilíndrico · ABS · Parabrisas ajustable', available: false },
];
export const sources = {
  catalog: { title: 'Catálogo de demostración MotoBlue', section: 'Motocicletas y precios', text: 'Registros locales de ejemplo: marca, modelo, cilindraje, categoría, características, precio COP y disponibilidad simulada. No constituyen inventario real ni ofertas comerciales vigentes.' },
  financing: { title: 'Guía de demostración MotoBlue', section: 'Financiación', text: 'Ejemplo orientativo: cuota inicial del 30 % y saldo a financiar, sujeto a evaluación de una entidad. Requisitos generales de ejemplo: documento de identidad y soporte de ingresos. No hay tasas, plazos ni aprobaciones confirmadas. No enviar documentos personales al chat.' },
  warranty: { title: 'Guía de demostración MotoBlue', section: 'Garantías y mantenimiento', text: 'Información general: consultar el manual del fabricante, conservar los soportes de mantenimiento y confirmar por escrito las condiciones de garantía con un asesor. No se establecen plazos ni coberturas comerciales o legales.' },
  locations: { title: 'Guía de demostración MotoBlue', section: 'Sedes', text: 'Presencia indicada: Medellín, Antioquia, Colombia. Sedes de ejemplo: El Poblado, Calle 10 # 43-20; Laureles, Carrera 70 # 44-15. Direcciones ficticias de demostración, no ubicaciones verificadas. Horarios pendientes de confirmación.' },
  services: { title: 'Guía de demostración MotoBlue', section: 'Servicios', text: 'Servicios representados en esta demostración: asesoría personalizada, consulta de disponibilidad, mantenimiento y solicitud de prueba de manejo. Toda cita o disponibilidad debe ser confirmada por un asesor; este chat no realiza reservas.' },
};
export type SourceKey = keyof typeof sources;
export type Answer = { kind: 'answer' | 'handoff' | 'unknown'; text: string; source?: SourceKey; bikes?: Motorcycle[] };
export const formatCOP = (value: number) => `$${new Intl.NumberFormat('es-CO').format(value)} COP`;
const normalize = (value: string) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export function getAnswer(input: string): Answer {
  const q = normalize(input);
  if (/reclam|queja|devol|reembols|legal|abogad|accidente|choque|pago|cobro|tarjeta|cuenta bancaria|datos personales|cedula|identidad|ingresos|salario|direccion personal|credito.*(?:aproba|aprueb)|(?:aproba|aprueb).*credito|reportad|datacredito|garantia.*(problema|falla|no|reclam)|(?:falla|problema|reclam).*garantia/.test(q)) {
    return { kind: 'handoff', text: 'Entiendo tu situación. Este tipo de solicitud requiere la atención de uno de nuestros asesores para brindarte una respuesta segura y personalizada. No compartas datos personales o financieros en este chat.' };
  }
  if (/financia|credito|cuota/.test(q)) return { kind: 'answer', source: 'financing', text: 'Como ejemplo, puedes explorar una cuota inicial del 30 % y financiar el saldo. Los requisitos generales serían identificación y soporte de ingresos, que debes entregar únicamente por un canal oficial seguro. Un asesor debe confirmar tasas, plazos y aprobación. Estas condiciones son de demostración.' };
  if (/garantia|mantenimiento|taller/.test(q)) return { kind: 'answer', source: 'warranty', text: 'Te recomendamos seguir el plan de mantenimiento del fabricante y conservar los soportes. La cobertura y duración de la garantía deben confirmarse con un asesor; no tenemos condiciones comerciales verificadas. Si tienes una falla o reclamación, solicita atención humana.' };
  if (/ubic|sede|donde|direccion|horario/.test(q)) return { kind: 'answer', source: 'locations', text: 'MotoBlue está en Medellín, Antioquia. Para esta demostración mostramos dos sedes ficticias: El Poblado — Calle 10 # 43-20 y Laureles — Carrera 70 # 44-15. No visites estas direcciones sin confirmación: las sedes reales y sus horarios están pendientes.' };
  if (/prueba|manejo|agendar|servicio|asesoria|cita/.test(q)) return { kind: 'answer', source: 'services', text: 'Puedes consultar por pruebas de manejo, mantenimiento y asesoría personalizada. Un asesor debe confirmar la motocicleta, disponibilidad y fecha. Esta demostración no agenda citas ni confirma reservas. ¿Quieres contactar con un asesor?' };
  const modelMatches = motorcycles.filter(b => q.includes(normalize(b.model)) || q.includes(normalize(b.model).replace(/[^a-z0-9]/g, '')));
  const named = modelMatches.length ? modelMatches : motorcycles.filter(b => q.includes(normalize(b.brand)));
  if (named.length) return { kind: 'answer', source: 'catalog', text: 'Estos son los modelos que encontré en nuestro catálogo de demostración. Los precios y la disponibilidad son ejemplos, no ofertas vigentes.', bikes: named };
  if (/moto|precio|cilindraje|catalogo|economica|barata|scooter|naked|deportiva|adventure|touring|urbana|doble proposito|compar/.test(q)) {
    let bikes = [...motorcycles];
    if (/bajo cilindraje|pequena|125|150/.test(q)) bikes = bikes.filter(b => b.cc <= 155);
    if (/economica|barata|menor precio/.test(q)) bikes = bikes.sort((a, b) => a.price - b.price).slice(0, 3);
    const category = ['scooter', 'naked', 'deportiva', 'adventure', 'touring', 'urbana', 'doble proposito'].find(c => q.includes(c));
    if (category) bikes = bikes.filter(b => normalize(b.category) === category);
    if (/disponible/.test(q)) bikes = bikes.filter(b => b.available);
    return { kind: 'answer', source: 'catalog', text: 'Encuentra tu próxima ruta entre estos modelos. Todos los datos, precios y existencias que ves son de demostración; confirma la información con un asesor.', bikes };
  }
  if (/^(hola|buenas|buenos dias|gracias|muchas gracias)[!. ?]*$/.test(q)) return { kind: 'answer', text: '¡Qué gusto tenerte aquí! 🏍️ Puedo ayudarte con motocicletas, precios de ejemplo, financiación, sedes y servicios. ¿Qué te gustaría conocer?' };
  return { kind: 'unknown', text: 'Lo siento, no tengo información suficiente para responder esa pregunta con seguridad. Para evitar darte información incorrecta, te recomiendo comunicarte con uno de nuestros asesores.' };
}