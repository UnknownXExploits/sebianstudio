import { describe, expect, it, vi } from 'vitest';
import { dispatch, run } from '@/sebian/runtime/standalone';
import { createStoredZip } from '@/sebian/runtime/package';

describe('standalone Sebian web runtime', () => {
  it('compiles source and returns a rendered UI tree', () => {
    const result = run(`Create text Greeting [
  value = "Hello from Sebian"
]`);

    expect(result.success, result.error).toBe(true);
    expect(result.uiTree).toMatchObject({
      type: 'text',
      props: { value: 'Hello from Sebian' },
    });
  });

  it('publishes nodes rendered through the UI module', () => {
    const result = run(`from ui import render

Create card Root [
  title = "Rendered through ui.render"
]
render(Root)`);

    expect(result.success, result.error).toBe(true);
    expect(result.uiTree?.type).toBe('card');
  });

  it('dispatches normalized DOM event names to Sebian handlers', () => {
    const result = run(`from core import print

Create button Action [
  text = "Click me"
  onClick.function = function() [
    print("clicked")
  ]
]`);

    expect(result.success, result.error).toBe(true);
    expect(result.uiTree?.events).toContain('click');
    const nodeId = result.uiTree?.id;
    if (typeof nodeId !== 'string') throw new Error('Expected rendered node id');
    const log = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    dispatch(nodeId, 'click');
    expect(log).toHaveBeenCalledWith('[Sebian]', 'clicked');
    log.mockRestore();
  });

  it('creates a valid ZIP containing the requested files', () => {
    const archive = createStoredZip([
      { name: 'index.html', content: '<main>App</main>' },
      { name: 'index.seb', content: 'print("ready")' },
    ]);

    const decoded = new TextDecoder().decode(archive);
    expect(new DataView(archive).getUint32(0, true)).toBe(0x04034b50);
    expect(decoded).toContain('index.html');
    expect(decoded).toContain('<main>App</main>');
    expect(decoded).toContain('index.seb');
    expect(decoded).toContain('print("ready")');
    expect(new DataView(archive, archive.byteLength - 22).getUint32(0, true)).toBe(0x06054b50);
  });
});
