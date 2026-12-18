// Sebian Programming Language - Main Export
// Complete ecosystem: Compiler + VM + Runtime

export * from './vm/types';
export * from './vm/vm';
export * from './vm/syscalls';
export * from './vm/stdlib';
export * from './compiler';

import { SebianVM } from './vm/vm';
import { compile, formatError, disassemble } from './compiler';
import { SebianValue, Chunk } from './vm/types';

export interface ExecutionResult {
  success: boolean;
  value?: SebianValue;
  output: string[];
  error?: string;
  bytecode?: Chunk;
}

export interface SebianRuntime {
  vm: SebianVM;
  execute: (source: string) => ExecutionResult;
  executeChunk: (chunk: Chunk) => ExecutionResult;
  getCapabilities: () => string[];
  reset: () => void;
  getState: () => any;
}

export function createRuntime(): SebianRuntime {
  const vm = new SebianVM();
  const output: string[] = [];
  
  vm.setOutputHandler((msg) => {
    output.push(msg);
  });
  
  const execute = (source: string): ExecutionResult => {
    output.length = 0;
    
    try {
      const result = compile(source);
      
      if (!result.success || !result.chunk) {
        const errorMessages = result.errors.map(e => formatError(e, source));
        return {
          success: false,
          output,
          error: errorMessages.join('\n'),
        };
      }
      
      const value = vm.run(result.chunk);
      
      return {
        success: true,
        value,
        output: [...output],
        bytecode: result.chunk,
      };
    } catch (error) {
      return {
        success: false,
        output: [...output],
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  };
  
  const executeChunk = (chunk: Chunk): ExecutionResult => {
    output.length = 0;
    
    try {
      const value = vm.run(chunk);
      return {
        success: true,
        value,
        output: [...output],
        bytecode: chunk,
      };
    } catch (error) {
      return {
        success: false,
        output: [...output],
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  };
  
  return {
    vm,
    execute,
    executeChunk,
    getCapabilities: () => vm.getCapabilities(),
    reset: () => vm.reset(),
    getState: () => vm.getState(),
  };
}

// Export convenience function
export { compile, formatError, disassemble };
