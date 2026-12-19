import { describe, expect, it } from 'vitest';
import { formatCOP, getAnswer, sources } from './bluebot';
describe('BlueBot demonstration safeguards', () => {
  it('formats COP using the requested grouping', () => expect(formatCOP(12500000)).toBe('$12.500.000 COP'));
  it.each(['Tengo una reclamación', 'Problemas con pagos', 'Quiero una devolución', 'Tuve un accidente', 'Tengo un problema legal', 'Estos son mis datos personales', 'Mi salario es privado', 'Tengo una falla de garantía', '¿Me aprueban el crédito?'])('refers sensitive request to a human: %s', q => expect(getAnswer(q).kind).toBe('handoff'));
  it('does not invent unknown information', () => expect(getAnswer('¿Cuál es el clima de mañana?').kind).toBe('unknown'));
  it('resolves motorcycle information to an existing local source', () => {
    const answer = getAnswer('Yamaha MT-03');
    expect(answer.bikes?.find(b => b.model === 'MT-03')?.cc).toBe(321);
    expect(answer.source).toBe('catalog');
    if (!answer.source) throw new Error('Missing source');
    expect(sources[answer.source].section).toBe('Motocicletas y precios');
  });
  it('keeps example financing at 30 percent without approving credit', () => expect(getAnswer('opciones de financiación').text).toContain('30 %'));
  it('retrieves only the requested model when its brand also matches other motorcycles', () => {
    expect(getAnswer('Yamaha MT-03').bikes?.map(bike => bike.id)).toEqual(['mt03']);
    expect(getAnswer('Kawasaki Ninja 400').bikes?.map(bike => bike.id)).toEqual(['ninja']);
  });
  it('still retrieves every matching motorcycle for a brand-only question', () => {
    expect(getAnswer('Yamaha').bikes?.map(bike => bike.id)).toEqual(['mt03', 'xtz']);
  });
});