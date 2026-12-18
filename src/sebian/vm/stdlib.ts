// Sebian Standard Library - Native Modules
// These are built-in modules available to Sebian programs

import { SebianValue, SebianModule, NativeFunction, SebianUINode } from './types';
import type { SebianVM } from './vm';

export function createNativeModule(name: string, vm: SebianVM): SebianModule {
  const exports = new Map<string, SebianValue>();
  
  switch (name) {
    case 'core':
      createCoreModule(exports, vm);
      break;
    case 'math':
      createMathModule(exports);
      break;
    case 'string':
      createStringModule(exports);
      break;
    case 'array':
      createArrayModule(exports);
      break;
    case 'ui':
    case 'sebian':
      createUIModule(exports, vm);
      break;
    case 'fs':
      createFSModule(exports);
      break;
    case 'net':
      createNetModule(exports);
      break;
    case 'time':
      createTimeModule(exports);
      break;
    case 'memory':
      createMemoryModule(exports);
      break;
  }
  
  return { name, exports, loaded: true };
}

function createCoreModule(exports: Map<string, SebianValue>, vm: SebianVM): void {
  exports.set('print', createNative((args) => {
    const msg = args.map(a => formatValue(a)).join(' ');
    console.log('[Sebian]', msg);
    return { type: 'null' };
  }));
  
  exports.set('type', createNative((args) => {
    if (args.length === 0) return { type: 'null' };
    return { type: 'string', value: args[0].type };
  }));
  
  exports.set('len', createNative((args) => {
    if (args.length === 0) return { type: 'null' };
    const val = args[0];
    if (val.type === 'string') return { type: 'number', value: val.value.length };
    if (val.type === 'array') return { type: 'number', value: val.value.length };
    if (val.type === 'object') return { type: 'number', value: val.value.size };
    return { type: 'null' };
  }));
  
  exports.set('str', createNative((args) => {
    if (args.length === 0) return { type: 'string', value: '' };
    return { type: 'string', value: formatValue(args[0]) };
  }));
  
  exports.set('num', createNative((args) => {
    if (args.length === 0) return { type: 'null' };
    const val = args[0];
    if (val.type === 'number') return val;
    if (val.type === 'string') {
      const num = parseFloat(val.value);
      if (isNaN(num)) return { type: 'null' };
      return { type: 'number', value: num };
    }
    if (val.type === 'boolean') return { type: 'number', value: val.value ? 1 : 0 };
    return { type: 'null' };
  }));
  
  exports.set('bool', createNative((args) => {
    if (args.length === 0) return { type: 'boolean', value: false };
    return { type: 'boolean', value: isTruthy(args[0]) };
  }));
  
  exports.set('keys', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'object') return { type: 'array', value: [] };
    const keys = Array.from(args[0].value.keys());
    return { type: 'array', value: keys.map(k => ({ type: 'string' as const, value: k })) };
  }));
  
  exports.set('values', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'object') return { type: 'array', value: [] };
    return { type: 'array', value: Array.from(args[0].value.values()) };
  }));
  
  exports.set('range', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'array', value: [] };
    const start = args.length > 1 && args[1].type === 'number' ? args[1].value : 0;
    const end = args[0].value;
    const step = args.length > 2 && args[2].type === 'number' ? args[2].value : 1;
    
    const result: SebianValue[] = [];
    for (let i = start; step > 0 ? i < end : i > end; i += step) {
      result.push({ type: 'number', value: i });
    }
    return { type: 'array', value: result };
  }));
}

function createMathModule(exports: Map<string, SebianValue>): void {
  // Constants
  exports.set('PI', { type: 'number', value: Math.PI });
  exports.set('E', { type: 'number', value: Math.E });
  exports.set('TAU', { type: 'number', value: Math.PI * 2 });
  exports.set('INFINITY', { type: 'number', value: Infinity });
  
  // Basic functions
  exports.set('abs', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'null' };
    return { type: 'number', value: Math.abs(args[0].value) };
  }));
  
  exports.set('floor', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'null' };
    return { type: 'number', value: Math.floor(args[0].value) };
  }));
  
  exports.set('ceil', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'null' };
    return { type: 'number', value: Math.ceil(args[0].value) };
  }));
  
  exports.set('round', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'null' };
    return { type: 'number', value: Math.round(args[0].value) };
  }));
  
  exports.set('sqrt', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'null' };
    return { type: 'number', value: Math.sqrt(args[0].value) };
  }));
  
  exports.set('pow', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'number' || args[1].type !== 'number') return { type: 'null' };
    return { type: 'number', value: Math.pow(args[0].value, args[1].value) };
  }));
  
  // Trigonometry
  exports.set('sin', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'null' };
    return { type: 'number', value: Math.sin(args[0].value) };
  }));
  
  exports.set('cos', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'null' };
    return { type: 'number', value: Math.cos(args[0].value) };
  }));
  
  exports.set('tan', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'null' };
    return { type: 'number', value: Math.tan(args[0].value) };
  }));
  
  exports.set('asin', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'null' };
    return { type: 'number', value: Math.asin(args[0].value) };
  }));
  
  exports.set('acos', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'null' };
    return { type: 'number', value: Math.acos(args[0].value) };
  }));
  
  exports.set('atan', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'null' };
    return { type: 'number', value: Math.atan(args[0].value) };
  }));
  
  exports.set('atan2', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'number' || args[1].type !== 'number') return { type: 'null' };
    return { type: 'number', value: Math.atan2(args[0].value, args[1].value) };
  }));
  
  // Logarithms
  exports.set('log', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'null' };
    return { type: 'number', value: Math.log(args[0].value) };
  }));
  
  exports.set('log10', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'null' };
    return { type: 'number', value: Math.log10(args[0].value) };
  }));
  
  exports.set('log2', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'null' };
    return { type: 'number', value: Math.log2(args[0].value) };
  }));
  
  exports.set('exp', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'null' };
    return { type: 'number', value: Math.exp(args[0].value) };
  }));
  
  // Random
  exports.set('random', createNative(() => {
    return { type: 'number', value: Math.random() };
  }));
  
  exports.set('randint', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'number' || args[1].type !== 'number') {
      return { type: 'null' };
    }
    const min = Math.floor(args[0].value);
    const max = Math.floor(args[1].value);
    return { type: 'number', value: Math.floor(Math.random() * (max - min + 1)) + min };
  }));
  
  // Min/max
  exports.set('min', createNative((args) => {
    const nums = args.filter(a => a.type === 'number').map(a => (a as any).value);
    if (nums.length === 0) return { type: 'null' };
    return { type: 'number', value: Math.min(...nums) };
  }));
  
  exports.set('max', createNative((args) => {
    const nums = args.filter(a => a.type === 'number').map(a => (a as any).value);
    if (nums.length === 0) return { type: 'null' };
    return { type: 'number', value: Math.max(...nums) };
  }));
  
  exports.set('clamp', createNative((args) => {
    if (args.length < 3 || args[0].type !== 'number' || args[1].type !== 'number' || args[2].type !== 'number') {
      return { type: 'null' };
    }
    return { type: 'number', value: Math.min(Math.max(args[0].value, args[1].value), args[2].value) };
  }));
  
  // Sign
  exports.set('sign', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'null' };
    return { type: 'number', value: Math.sign(args[0].value) };
  }));
}

function createStringModule(exports: Map<string, SebianValue>): void {
  exports.set('char_code_at', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'string' || args[1].type !== 'number') return { type: 'null' };
    return { type: 'number', value: args[0].value.charCodeAt(args[1].value) };
  }));
  exports.set('from_char_code', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'string', value: '' };
    return { type: 'string', value: String.fromCharCode(args[0].value) };
  }));
  exports.set('is_alpha', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'string') return { type: 'boolean', value: false };
    return { type: 'boolean', value: /^[A-Za-z]$/.test(args[0].value) };
  }));
  exports.set('is_digit', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'string') return { type: 'boolean', value: false };
    return { type: 'boolean', value: /^[0-9]$/.test(args[0].value) };
  }));
  exports.set('slice', createNative((args) => {
    if (args.length < 3 || args[0].type !== 'string' || args[1].type !== 'number' || args[2].type !== 'number') return { type: 'string', value: '' };
    return { type: 'string', value: args[0].value.slice(args[1].value, args[2].value) };
  }));
  exports.set('split_lines', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'string') return { type: 'array', value: [] };
    return { type: 'array', value: args[0].value.split(/\r?\n/).map(value => ({ type: 'string' as const, value })) };
  }));
  exports.set('upper', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'string') return { type: 'null' };
    return { type: 'string', value: args[0].value.toUpperCase() };
  }));
  
  exports.set('lower', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'string') return { type: 'null' };
    return { type: 'string', value: args[0].value.toLowerCase() };
  }));
  
  exports.set('trim', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'string') return { type: 'null' };
    return { type: 'string', value: args[0].value.trim() };
  }));
  
  exports.set('split', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'string' || args[1].type !== 'string') {
      return { type: 'array', value: [] };
    }
    const parts = args[0].value.split(args[1].value);
    return { type: 'array', value: parts.map(p => ({ type: 'string' as const, value: p })) };
  }));
  
  exports.set('join', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'array' || args[1].type !== 'string') {
      return { type: 'string', value: '' };
    }
    const parts = args[0].value.map(v => formatValue(v));
    return { type: 'string', value: parts.join(args[1].value) };
  }));
  
  exports.set('replace', createNative((args) => {
    if (args.length < 3 || args[0].type !== 'string' || args[1].type !== 'string' || args[2].type !== 'string') {
      return { type: 'null' };
    }
    return { type: 'string', value: args[0].value.split(args[1].value).join(args[2].value) };
  }));
  
  exports.set('contains', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'string' || args[1].type !== 'string') {
      return { type: 'boolean', value: false };
    }
    return { type: 'boolean', value: args[0].value.includes(args[1].value) };
  }));
  
  exports.set('starts_with', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'string' || args[1].type !== 'string') {
      return { type: 'boolean', value: false };
    }
    return { type: 'boolean', value: args[0].value.startsWith(args[1].value) };
  }));
  
  exports.set('ends_with', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'string' || args[1].type !== 'string') {
      return { type: 'boolean', value: false };
    }
    return { type: 'boolean', value: args[0].value.endsWith(args[1].value) };
  }));
  
  exports.set('substr', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'string' || args[1].type !== 'number') {
      return { type: 'null' };
    }
    const start = args[1].value;
    const len = args.length > 2 && args[2].type === 'number' ? args[2].value : undefined;
    return { type: 'string', value: args[0].value.substr(start, len) };
  }));
  
  exports.set('char_at', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'string' || args[1].type !== 'number') {
      return { type: 'null' };
    }
    const char = args[0].value.charAt(args[1].value);
    return char ? { type: 'string', value: char } : { type: 'null' };
  }));
  
  exports.set('index_of', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'string' || args[1].type !== 'string') {
      return { type: 'number', value: -1 };
    }
    return { type: 'number', value: args[0].value.indexOf(args[1].value) };
  }));
  
  exports.set('repeat', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'string' || args[1].type !== 'number') {
      return { type: 'null' };
    }
    return { type: 'string', value: args[0].value.repeat(Math.floor(args[1].value)) };
  }));
  
  exports.set('pad_start', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'string' || args[1].type !== 'number') {
      return { type: 'null' };
    }
    const padChar = args.length > 2 && args[2].type === 'string' ? args[2].value : ' ';
    return { type: 'string', value: args[0].value.padStart(args[1].value, padChar) };
  }));
  
  exports.set('pad_end', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'string' || args[1].type !== 'number') {
      return { type: 'null' };
    }
    const padChar = args.length > 2 && args[2].type === 'string' ? args[2].value : ' ';
    return { type: 'string', value: args[0].value.padEnd(args[1].value, padChar) };
  }));
}

function createArrayModule(exports: Map<string, SebianValue>): void {
  exports.set('push', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'array') return { type: 'null' };
    args[0].value.push(args[1]);
    return { type: 'number', value: args[0].value.length };
  }));
  
  exports.set('pop', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'array') return { type: 'null' };
    const val = args[0].value.pop();
    return val ?? { type: 'null' };
  }));
  
  exports.set('shift', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'array') return { type: 'null' };
    const val = args[0].value.shift();
    return val ?? { type: 'null' };
  }));
  
  exports.set('unshift', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'array') return { type: 'null' };
    args[0].value.unshift(args[1]);
    return { type: 'number', value: args[0].value.length };
  }));
  
  exports.set('slice', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'array' || args[1].type !== 'number') {
      return { type: 'array', value: [] };
    }
    const start = args[1].value;
    const end = args.length > 2 && args[2].type === 'number' ? args[2].value : undefined;
    return { type: 'array', value: args[0].value.slice(start, end) };
  }));
  
  exports.set('concat', createNative((args) => {
    const result: SebianValue[] = [];
    for (const arg of args) {
      if (arg.type === 'array') {
        result.push(...arg.value);
      } else {
        result.push(arg);
      }
    }
    return { type: 'array', value: result };
  }));
  
  exports.set('reverse', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'array') return { type: 'array', value: [] };
    return { type: 'array', value: [...args[0].value].reverse() };
  }));
  
  exports.set('includes', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'array') return { type: 'boolean', value: false };
    const found = args[0].value.some(v => valuesEqual(v, args[1]));
    return { type: 'boolean', value: found };
  }));
  
  exports.set('index_of', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'array') return { type: 'number', value: -1 };
    const idx = args[0].value.findIndex(v => valuesEqual(v, args[1]));
    return { type: 'number', value: idx };
  }));
  
  exports.set('fill', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'number') return { type: 'array', value: [] };
    const len = args[0].value;
    const val = args[1];
    return { type: 'array', value: Array(Math.floor(len)).fill(val) };
  }));
}

function createUIModule(exports: Map<string, SebianValue>, vm: SebianVM): void {
  // UI element types
  for (const name of [
    'nav', 'header', 'footer', 'section', 'card', 'grid', 'sidebar',
    'form', 'modal', 'table', 'badge', 'button', 'buttons', 'input',
    'inputs', 'text', 'image', 'container', 'containers',
  ]) {
    exports.set(name, { type: 'string', value: name });
  }
  
  // Tracker for state management
  exports.set('tracker', {
    type: 'object',
    value: new Map([
      ['count', { type: 'number', value: 0 }],
      ['up', createNative(() => {
        // This would be implemented with proper state management
        return { type: 'null' };
      })],
      ['down', createNative(() => {
        return { type: 'null' };
      })],
    ]),
  });
  
  // Create UI node
  exports.set('create', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'string') return { type: 'null' };
    const node: SebianUINode = {
      id: 'seb_' + Math.random().toString(36).substr(2, 9),
      type: args[0].value,
      props: new Map(),
      children: [],
      eventHandlers: new Map(),
      parent: null,
    };
    return { type: 'ui_node', value: node };
  }));
  
  // Set prop on UI node
  exports.set('set_prop', createNative((args) => {
    if (args.length < 3 || args[0].type !== 'ui_node' || args[1].type !== 'string') {
      return { type: 'null' };
    }
    args[0].value.props.set(args[1].value, args[2]);
    return args[0];
  }));
  
  // Add child to UI node
  exports.set('append', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'ui_node' || args[1].type !== 'ui_node') {
      return { type: 'null' };
    }
    args[1].value.parent = args[0].value;
    args[0].value.children.push(args[1].value);
    return args[0];
  }));
  
  // Render to screen
  exports.set('render', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'ui_node') return { type: 'null' };
    // This would trigger the UI update handler
    return { type: 'boolean', value: true };
  }));
  
  const stateStores = new Map<string, Map<string, SebianValue>>();
  exports.set('state', {
    type: 'object',
    value: new Map<string, SebianValue>([
      ['create', createNative((args) => {
        const initial = args[0]?.type === 'object' ? args[0].value : new Map<string, SebianValue>();
        const id = `state_${stateStores.size + 1}`;
        stateStores.set(id, new Map(initial));
        return { type: 'object', value: new Map([['id', { type: 'string', value: id }]]) };
      })],
      ['set', createNative((args) => {
        if (args[0]?.type !== 'object' || args[1]?.type !== 'string') return { type: 'boolean', value: false };
        const id = args[0].value.get('id');
        const store = id?.type === 'string' ? stateStores.get(id.value) : undefined;
        if (!store) return { type: 'boolean', value: false };
        store.set(args[1].value, args[2]);
        return { type: 'boolean', value: true };
      })],
      ['get', createNative((args) => {
        if (args[0]?.type !== 'object' || args[1]?.type !== 'string') return { type: 'null' };
        const id = args[0].value.get('id');
        const store = id?.type === 'string' ? stateStores.get(id.value) : undefined;
        return store?.get(args[1].value) ?? { type: 'null' };
      })],
    ]),
  });

  let currentRoute = '/';
  const routes = new Map<string, SebianValue>();
  exports.set('router', {
    type: 'object',
    value: new Map<string, SebianValue>([
      ['page', createNative((args) => {
        if (args[0]?.type === 'string') routes.set(args[0].value, args[1] ?? { type: 'null' });
        return { type: 'boolean', value: true };
      })],
      ['navigate', createNative((args) => {
        if (args[0]?.type === 'string') currentRoute = args[0].value;
        return { type: 'string', value: currentRoute };
      })],
      ['current', createNative(() => ({ type: 'string', value: currentRoute }))],
    ]),
  });
}

function createFSModule(exports: Map<string, SebianValue>): void {
  const virtualFS = new Map<string, string>();
  
  exports.set('read', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'string') return { type: 'null' };
    const content = virtualFS.get(args[0].value);
    if (content === undefined) return { type: 'null' };
    return { type: 'string', value: content };
  }));
  
  exports.set('write', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'string' || args[1].type !== 'string') {
      return { type: 'boolean', value: false };
    }
    virtualFS.set(args[0].value, args[1].value);
    return { type: 'boolean', value: true };
  }));
  
  exports.set('delete', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'string') return { type: 'boolean', value: false };
    return { type: 'boolean', value: virtualFS.delete(args[0].value) };
  }));
  
  exports.set('exists', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'string') return { type: 'boolean', value: false };
    return { type: 'boolean', value: virtualFS.has(args[0].value) };
  }));
  
  exports.set('list', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'string') return { type: 'array', value: [] };
    const prefix = args[0].value.endsWith('/') ? args[0].value : args[0].value + '/';
    const files: SebianValue[] = [];
    for (const path of virtualFS.keys()) {
      if (path.startsWith(prefix)) {
        const relative = path.slice(prefix.length);
        const firstPart = relative.split('/')[0];
        if (firstPart && !files.some(f => f.type === 'string' && f.value === firstPart)) {
          files.push({ type: 'string', value: firstPart });
        }
      }
    }
    return { type: 'array', value: files };
  }));
}

function createNetModule(exports: Map<string, SebianValue>): void {
  exports.set('fetch', createNative((args) => {
    // Async operations would need special handling in the VM
    // For now, return a placeholder
    return { type: 'null' };
  }));

  const routes = new Map<string, SebianValue>();
  exports.set('server', {
    type: 'object',
    value: new Map<string, SebianValue>([
      ['route', createNative((args) => {
        if (args.length >= 3 && args[0].type === 'string' && args[1].type === 'string') {
          routes.set(`${args[0].value}:${args[1].value}`, args[2]);
          return { type: 'boolean', value: true };
        }
        return { type: 'boolean', value: false };
      })],
      ['respond', createNative((args) => {
        const status = args[0]?.type === 'number' ? args[0].value : 200;
        return {
          type: 'object',
          value: new Map<string, SebianValue>([
            ['status', { type: 'number', value: status }],
            ['body', args[1] ?? { type: 'null' }],
          ]),
        };
      })],
    ]),
  });
}

function createTimeModule(exports: Map<string, SebianValue>): void {
  exports.set('now', createNative(() => {
    return { type: 'number', value: Date.now() };
  }));
  
  exports.set('timestamp', createNative(() => {
    return { type: 'number', value: Math.floor(Date.now() / 1000) };
  }));
  
  exports.set('format', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') {
      return { type: 'string', value: new Date().toISOString() };
    }
    return { type: 'string', value: new Date(args[0].value).toISOString() };
  }));
}

// C++ style memory management module
// Simulates ReadProcessMemory / WriteProcessMemory
const memoryBlocks = new Map<number, ArrayBuffer>();
let memoryHandleId = 1;

function createMemoryModule(exports: Map<string, SebianValue>): void {
  // allocMemory(size) -> handle
  exports.set('alloc', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'null' };
    const size = Math.floor(args[0].value);
    if (size <= 0 || size > 64 * 1024 * 1024) return { type: 'null' };
    const handle = memoryHandleId++;
    memoryBlocks.set(handle, new ArrayBuffer(size));
    return { type: 'number', value: handle };
  }));

  // readMemory(handle, offset, size) -> array of bytes
  exports.set('read', createNative((args) => {
    if (args.length < 3 || args[0].type !== 'number' || args[1].type !== 'number' || args[2].type !== 'number') return { type: 'null' };
    const block = memoryBlocks.get(args[0].value);
    if (!block) return { type: 'null' };
    const offset = Math.floor(args[1].value);
    const size = Math.floor(args[2].value);
    if (offset < 0 || offset + size > block.byteLength) return { type: 'null' };
    const view = new Uint8Array(block, offset, size);
    return { type: 'array', value: Array.from(view).map(b => ({ type: 'number' as const, value: b })) };
  }));

  // writeMemory(handle, offset, bytes[]) -> number of bytes written
  exports.set('write', createNative((args) => {
    if (args.length < 3 || args[0].type !== 'number' || args[1].type !== 'number' || args[2].type !== 'array') return { type: 'null' };
    const block = memoryBlocks.get(args[0].value);
    if (!block) return { type: 'null' };
    const offset = Math.floor(args[1].value);
    const bytes = args[2].value;
    if (offset < 0 || offset + bytes.length > block.byteLength) return { type: 'null' };
    const view = new Uint8Array(block, offset, bytes.length);
    for (let i = 0; i < bytes.length; i++) {
      const b = bytes[i];
      view[i] = b.type === 'number' ? (b.value & 0xFF) : 0;
    }
    return { type: 'number', value: bytes.length };
  }));

  // freeMemory(handle) -> boolean
  exports.set('free', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'boolean', value: false };
    return { type: 'boolean', value: memoryBlocks.delete(args[0].value) };
  }));

  // memorySize(handle) -> number
  exports.set('size', createNative((args) => {
    if (args.length === 0 || args[0].type !== 'number') return { type: 'null' };
    const block = memoryBlocks.get(args[0].value);
    if (!block) return { type: 'null' };
    return { type: 'number', value: block.byteLength };
  }));

  // readInt32(handle, offset) -> number  
  exports.set('readInt32', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'number' || args[1].type !== 'number') return { type: 'null' };
    const block = memoryBlocks.get(args[0].value);
    if (!block) return { type: 'null' };
    const offset = Math.floor(args[1].value);
    if (offset < 0 || offset + 4 > block.byteLength) return { type: 'null' };
    const view = new DataView(block);
    return { type: 'number', value: view.getInt32(offset, true) };
  }));

  // writeInt32(handle, offset, value)
  exports.set('writeInt32', createNative((args) => {
    if (args.length < 3 || args[0].type !== 'number' || args[1].type !== 'number' || args[2].type !== 'number') return { type: 'null' };
    const block = memoryBlocks.get(args[0].value);
    if (!block) return { type: 'null' };
    const offset = Math.floor(args[1].value);
    if (offset < 0 || offset + 4 > block.byteLength) return { type: 'null' };
    const view = new DataView(block);
    view.setInt32(offset, args[2].value, true);
    return { type: 'boolean', value: true };
  }));

  // readFloat64(handle, offset) -> number
  exports.set('readFloat64', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'number' || args[1].type !== 'number') return { type: 'null' };
    const block = memoryBlocks.get(args[0].value);
    if (!block) return { type: 'null' };
    const offset = Math.floor(args[1].value);
    if (offset < 0 || offset + 8 > block.byteLength) return { type: 'null' };
    const view = new DataView(block);
    return { type: 'number', value: view.getFloat64(offset, true) };
  }));

  // writeFloat64(handle, offset, value)
  exports.set('writeFloat64', createNative((args) => {
    if (args.length < 3 || args[0].type !== 'number' || args[1].type !== 'number' || args[2].type !== 'number') return { type: 'null' };
    const block = memoryBlocks.get(args[0].value);
    if (!block) return { type: 'null' };
    const offset = Math.floor(args[1].value);
    if (offset < 0 || offset + 8 > block.byteLength) return { type: 'null' };
    const view = new DataView(block);
    view.setFloat64(offset, args[2].value, true);
    return { type: 'boolean', value: true };
  }));

  // copyMemory(srcHandle, srcOffset, dstHandle, dstOffset, size) -> bytes copied
  exports.set('copy', createNative((args) => {
    if (args.length < 5) return { type: 'null' };
    const srcBlock = memoryBlocks.get(args[0].type === 'number' ? args[0].value : -1);
    const dstBlock = memoryBlocks.get(args[2].type === 'number' ? args[2].value : -1);
    if (!srcBlock || !dstBlock) return { type: 'null' };
    const srcOff = args[1].type === 'number' ? Math.floor(args[1].value) : 0;
    const dstOff = args[3].type === 'number' ? Math.floor(args[3].value) : 0;
    const copySize = args[4].type === 'number' ? Math.floor(args[4].value) : 0;
    if (srcOff + copySize > srcBlock.byteLength || dstOff + copySize > dstBlock.byteLength) return { type: 'null' };
    new Uint8Array(dstBlock, dstOff, copySize).set(new Uint8Array(srcBlock, srcOff, copySize));
    return { type: 'number', value: copySize };
  }));

  // readString(handle, offset, maxLen) -> string (reads null-terminated)
  exports.set('readString', createNative((args) => {
    if (args.length < 2 || args[0].type !== 'number' || args[1].type !== 'number') return { type: 'null' };
    const block = memoryBlocks.get(args[0].value);
    if (!block) return { type: 'null' };
    const offset = Math.floor(args[1].value);
    const maxLen = args.length > 2 && args[2].type === 'number' ? Math.floor(args[2].value) : 256;
    const view = new Uint8Array(block, offset, Math.min(maxLen, block.byteLength - offset));
    let str = '';
    for (let i = 0; i < view.length; i++) {
      if (view[i] === 0) break;
      str += String.fromCharCode(view[i]);
    }
    return { type: 'string', value: str };
  }));

  // writeString(handle, offset, str) -> bytes written
  exports.set('writeString', createNative((args) => {
    if (args.length < 3 || args[0].type !== 'number' || args[1].type !== 'number' || args[2].type !== 'string') return { type: 'null' };
    const block = memoryBlocks.get(args[0].value);
    if (!block) return { type: 'null' };
    const offset = Math.floor(args[1].value);
    const str = args[2].value;
    if (offset + str.length + 1 > block.byteLength) return { type: 'null' };
    const view = new Uint8Array(block, offset, str.length + 1);
    for (let i = 0; i < str.length; i++) {
      view[i] = str.charCodeAt(i) & 0xFF;
    }
    view[str.length] = 0; // null terminator
    return { type: 'number', value: str.length + 1 };
  }));
}

// Helper functions
function createNative(fn: NativeFunction): SebianValue {
  return { type: 'native', value: fn };
}

function formatValue(value: SebianValue): string {
  switch (value.type) {
    case 'null': return 'null';
    case 'boolean': return value.value ? 'true' : 'false';
    case 'number': return String(value.value);
    case 'string': return value.value;
    case 'array': return '[' + value.value.map(formatValue).join(', ') + ']';
    case 'object': {
      const entries = Array.from(value.value.entries());
      return '{' + entries.map(([k, v]) => `${k}: ${formatValue(v)}`).join(', ') + '}';
    }
    case 'function': return `<fn ${value.value.name}>`;
    case 'closure': return `<closure ${value.value.function.name}>`;
    case 'native': return '<native fn>';
    case 'ui_node': return `<ui:${value.value.type}>`;
    case 'module': return `<module ${value.value.name}>`;
  }
}

function isTruthy(value: SebianValue): boolean {
  if (value.type === 'null') return false;
  if (value.type === 'boolean') return value.value;
  if (value.type === 'number') return value.value !== 0;
  if (value.type === 'string') return value.value.length > 0;
  return true;
}

function valuesEqual(a: SebianValue, b: SebianValue): boolean {
  if (a.type !== b.type) return false;
  if (a.type === 'null') return true;
  if (a.type === 'boolean') return a.value === (b as any).value;
  if (a.type === 'number') return a.value === (b as any).value;
  if (a.type === 'string') return a.value === (b as any).value;
  return a === b;
}
