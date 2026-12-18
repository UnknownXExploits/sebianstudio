import { describe, expect, it } from 'vitest';
import { SebianVM } from '@/sebian/vm/vm';
import { createNativeModule } from '@/sebian/vm/stdlib';
import type { SebianValue } from '@/sebian/vm/types';

function call(native: SebianValue | undefined, args: SebianValue[], vm: SebianVM): SebianValue {
  if (!native || native.type !== 'native') throw new Error('Expected native function');
  return native.value(args, vm);
}

const string = (value: string): SebianValue => ({ type: 'string', value });
const number = (value: number): SebianValue => ({ type: 'number', value });

describe('Sebian runtime modules', () => {
  it('exposes semantic UI primitives and mutable state', () => {
    const vm = new SebianVM();
    const ui = createNativeModule('ui', vm);
    expect(ui.exports.get('nav')).toEqual(string('nav'));
    expect(ui.exports.get('card')).toEqual(string('card'));

    const state = ui.exports.get('state');
    if (state?.type !== 'object') throw new Error('Expected state module');
    const store = call(state.value.get('create'), [{
      type: 'object',
      value: new Map([['counter', number(0)]]),
    }], vm);

    expect(call(state.value.get('set'), [store, string('counter'), number(4)], vm)).toEqual({
      type: 'boolean',
      value: true,
    });
    expect(call(state.value.get('get'), [store, string('counter')], vm)).toEqual(number(4));
  });

  it('provides router operations and server route/response primitives', () => {
    const vm = new SebianVM();
    const ui = createNativeModule('ui', vm);
    const router = ui.exports.get('router');
    if (router?.type !== 'object') throw new Error('Expected router module');
    expect(call(router.value.get('navigate'), [string('/about')], vm)).toEqual(string('/about'));
    expect(call(router.value.get('current'), [], vm)).toEqual(string('/about'));

    const net = createNativeModule('net', vm);
    const server = net.exports.get('server');
    if (server?.type !== 'object') throw new Error('Expected server module');
    expect(call(server.value.get('route'), [string('GET'), string('/api/ping'), { type: 'null' }], vm)).toEqual({
      type: 'boolean',
      value: true,
    });
    const response = call(server.value.get('respond'), [number(200), string('ready')], vm);
    expect(response.type).toBe('object');
    if (response.type === 'object') {
      expect(response.value.get('status')).toEqual(number(200));
      expect(response.value.get('body')).toEqual(string('ready'));
    }
  });

  it('exports character and identifier helpers from string', () => {
    const vm = new SebianVM();
    const strings = createNativeModule('string', vm);
    expect(call(strings.exports.get('char_code_at'), [string('A'), number(0)], vm)).toEqual(number(65));
    expect(call(strings.exports.get('is_alpha'), [string('z')], vm)).toEqual({ type: 'boolean', value: true });
    expect(call(strings.exports.get('is_digit'), [string('8')], vm)).toEqual({ type: 'boolean', value: true });
    expect(call(strings.exports.get('slice'), [string('sebian'), number(1), number(4)], vm)).toEqual(string('ebi'));
  });
});
