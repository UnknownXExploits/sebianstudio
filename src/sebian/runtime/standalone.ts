import { createRuntime } from '../index';
import type { SebianUINode, SebianValue } from '../vm/types';

const runtime = createRuntime();
let renderedTree: SebianUINode | null = null;
let output: string[] = [];

runtime.vm.setUIUpdateHandler((root) => {
  renderedTree = root;
});

function toHostValue(value: SebianValue): unknown {
  switch (value.type) {
    case 'null':
      return null;
    case 'boolean':
    case 'number':
    case 'string':
      return value.value;
    case 'array':
      return value.value.map(toHostValue);
    case 'object':
      return Object.fromEntries([...value.value].map(([key, item]) => [key, toHostValue(item)]));
    case 'ui_node':
      return serializeNode(value.value);
    case 'function':
    case 'closure':
    case 'native':
    case 'module':
      return undefined;
  }
}

function serializeNode(node: SebianUINode): Record<string, unknown> {
  return {
    id: node.id,
    type: node.type,
    props: Object.fromEntries([...node.props].map(([key, value]) => [key, toHostValue(value)])),
    events: [...node.eventHandlers.keys()],
    children: node.children.map(serializeNode),
  };
}

function toSebianValue(value: unknown): SebianValue {
  if (value === null || value === undefined) return { type: 'null' };
  if (typeof value === 'string') return { type: 'string', value };
  if (typeof value === 'number') return { type: 'number', value };
  if (typeof value === 'boolean') return { type: 'boolean', value };
  if (Array.isArray(value)) return { type: 'array', value: value.map(toSebianValue) };
  if (typeof value === 'object') {
    return {
      type: 'object',
      value: new Map(Object.entries(value).map(([key, item]) => [key, toSebianValue(item)])),
    };
  }
  return { type: 'null' };
}

function getTree(): Record<string, unknown> | null {
  return renderedTree ? serializeNode(renderedTree) : null;
}

export function run(source: string) {
  runtime.reset();
  renderedTree = null;
  output = [];
  runtime.vm.setOutputHandler((message) => output.push(message));
  const result = runtime.execute(source);
  return {
    success: result.success,
    error: result.error,
    output: [...output],
    uiTree: getTree(),
  };
}

export function dispatch(nodeId: string, eventName: string, eventData: unknown = {}) {
  runtime.vm.dispatchUIEvent(nodeId, eventName.toLowerCase(), toSebianValue(eventData));
  return { uiTree: getTree(), output: [...output] };
}
