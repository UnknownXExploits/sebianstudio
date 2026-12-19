var F = Object.defineProperty;
var x = (n, e, t) => e in n ? F(n, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : n[e] = t;
var f = (n, e, t) => x(n, typeof e != "symbol" ? e + "" : e, t);
var a = /* @__PURE__ */ ((n) => (n[n.OP_PUSH_CONST = 1] = "OP_PUSH_CONST", n[n.OP_POP = 2] = "OP_POP", n[n.OP_DUP = 3] = "OP_DUP", n[n.OP_SWAP = 4] = "OP_SWAP", n[n.OP_LOAD_GLOBAL = 16] = "OP_LOAD_GLOBAL", n[n.OP_STORE_GLOBAL = 17] = "OP_STORE_GLOBAL", n[n.OP_LOAD_LOCAL = 18] = "OP_LOAD_LOCAL", n[n.OP_STORE_LOCAL = 19] = "OP_STORE_LOCAL", n[n.OP_LOAD_UPVALUE = 20] = "OP_LOAD_UPVALUE", n[n.OP_STORE_UPVALUE = 21] = "OP_STORE_UPVALUE", n[n.OP_CLOSE_UPVALUE = 22] = "OP_CLOSE_UPVALUE", n[n.OP_GET_PROP = 32] = "OP_GET_PROP", n[n.OP_SET_PROP = 33] = "OP_SET_PROP", n[n.OP_GET_INDEX = 34] = "OP_GET_INDEX", n[n.OP_SET_INDEX = 35] = "OP_SET_INDEX", n[n.OP_ADD = 48] = "OP_ADD", n[n.OP_SUB = 49] = "OP_SUB", n[n.OP_MUL = 50] = "OP_MUL", n[n.OP_DIV = 51] = "OP_DIV", n[n.OP_MOD = 52] = "OP_MOD", n[n.OP_NEG = 53] = "OP_NEG", n[n.OP_POW = 54] = "OP_POW", n[n.OP_EQ = 64] = "OP_EQ", n[n.OP_NEQ = 65] = "OP_NEQ", n[n.OP_LT = 66] = "OP_LT", n[n.OP_LTE = 67] = "OP_LTE", n[n.OP_GT = 68] = "OP_GT", n[n.OP_GTE = 69] = "OP_GTE", n[n.OP_NOT = 80] = "OP_NOT", n[n.OP_AND = 81] = "OP_AND", n[n.OP_OR = 82] = "OP_OR", n[n.OP_JMP = 96] = "OP_JMP", n[n.OP_JMP_IF_FALSE = 97] = "OP_JMP_IF_FALSE", n[n.OP_JMP_IF_TRUE = 98] = "OP_JMP_IF_TRUE", n[n.OP_LOOP = 99] = "OP_LOOP", n[n.OP_CALL = 112] = "OP_CALL", n[n.OP_RET = 113] = "OP_RET", n[n.OP_MAKE_CLOSURE = 114] = "OP_MAKE_CLOSURE", n[n.OP_BIND_METHOD = 115] = "OP_BIND_METHOD", n[n.OP_MAKE_ARRAY = 128] = "OP_MAKE_ARRAY", n[n.OP_MAKE_OBJECT = 129] = "OP_MAKE_OBJECT", n[n.OP_MAKE_CLASS = 130] = "OP_MAKE_CLASS", n[n.OP_UI_CREATE_NODE = 144] = "OP_UI_CREATE_NODE", n[n.OP_UI_SET_PROP = 145] = "OP_UI_SET_PROP", n[n.OP_UI_BIND_EVENT = 146] = "OP_UI_BIND_EVENT", n[n.OP_UI_APPEND = 147] = "OP_UI_APPEND", n[n.OP_UI_RENDER = 148] = "OP_UI_RENDER", n[n.OP_UI_REMOVE = 149] = "OP_UI_REMOVE", n[n.OP_UI_CLONE = 150] = "OP_UI_CLONE", n[n.OP_SYSCALL = 160] = "OP_SYSCALL", n[n.OP_IMPORT_MODULE = 161] = "OP_IMPORT_MODULE", n[n.OP_EXPORT = 162] = "OP_EXPORT", n[n.OP_PRINT = 163] = "OP_PRINT", n[n.OP_HALT = 175] = "OP_HALT", n[n.OP_BREAKPOINT = 240] = "OP_BREAKPOINT", n[n.OP_NOP = 255] = "OP_NOP", n))(a || {});
const m = {
  // Core syscalls (always available)
  PRINT: 1,
  TYPE_OF: 2,
  TO_STRING: 3,
  TO_NUMBER: 4,
  // Math syscalls
  MATH_SIN: 256,
  MATH_COS: 257,
  MATH_TAN: 258,
  MATH_SQRT: 259,
  MATH_POW: 260,
  MATH_ABS: 261,
  MATH_FLOOR: 262,
  MATH_CEIL: 263,
  MATH_ROUND: 264,
  MATH_RANDOM: 265,
  MATH_MIN: 266,
  MATH_MAX: 267,
  MATH_LOG: 268,
  MATH_EXP: 269,
  // String syscalls
  STRING_LENGTH: 512,
  STRING_UPPER: 513,
  STRING_LOWER: 514,
  STRING_SPLIT: 515,
  STRING_JOIN: 516,
  STRING_TRIM: 517,
  STRING_REPLACE: 518,
  STRING_CONTAINS: 519,
  STRING_STARTS_WITH: 520,
  STRING_ENDS_WITH: 521,
  STRING_SUBSTR: 522,
  STRING_CHAR_AT: 523,
  STRING_INDEX_OF: 524,
  // Array syscalls
  ARRAY_LENGTH: 768,
  ARRAY_PUSH: 769,
  ARRAY_POP: 770,
  ARRAY_REVERSE: 775,
  ARRAY_INCLUDES: 781,
  // JSON syscalls
  JSON_PARSE: 1024,
  JSON_STRINGIFY: 1025,
  // File system syscalls (requires 'fs' capability)
  FS_READ: 1536,
  FS_WRITE: 1537,
  FS_DELETE: 1538,
  FS_LIST: 1539,
  FS_EXISTS: 1540,
  // Time syscalls (requires 'time' capability)
  TIME_NOW: 2048,
  TIME_SET_TIMEOUT: 2049,
  // Memory syscalls
  MEMORY_ALLOC: 3072,
  MEMORY_READ: 3073,
  MEMORY_WRITE: 3074,
  MEMORY_FREE: 3075,
  MEMORY_SIZE: 3076,
  MEMORY_COPY: 3077
}, O = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
let B = 1, G = 1;
function H(n, e, t) {
  switch (n) {
    case m.PRINT: {
      const s = e.map((r) => P(r)).join(" ");
      return console.log("[Sebian]", s), { success: !0, value: { type: "null" } };
    }
    case m.TYPE_OF:
      return e.length === 0 ? { success: !1, error: "type_of requires 1 argument" } : { success: !0, value: { type: "string", value: e[0].type } };
    case m.TO_STRING:
      return e.length === 0 ? { success: !1, error: "to_string requires 1 argument" } : { success: !0, value: { type: "string", value: P(e[0]) } };
    case m.TO_NUMBER: {
      if (e.length === 0) return { success: !1, error: "to_number requires 1 argument" };
      const s = e[0];
      if (s.type === "number") return { success: !0, value: s };
      if (s.type === "string") {
        const r = parseFloat(s.value);
        return isNaN(r) ? { success: !0, value: { type: "null" } } : { success: !0, value: { type: "number", value: r } };
      }
      return s.type === "boolean" ? { success: !0, value: { type: "number", value: s.value ? 1 : 0 } } : { success: !0, value: { type: "null" } };
    }
    case m.MATH_SIN:
      return e.length === 0 || e[0].type !== "number" ? { success: !1, error: "sin requires a number" } : { success: !0, value: { type: "number", value: Math.sin(e[0].value) } };
    case m.MATH_COS:
      return e.length === 0 || e[0].type !== "number" ? { success: !1, error: "cos requires a number" } : { success: !0, value: { type: "number", value: Math.cos(e[0].value) } };
    case m.MATH_TAN:
      return e.length === 0 || e[0].type !== "number" ? { success: !1, error: "tan requires a number" } : { success: !0, value: { type: "number", value: Math.tan(e[0].value) } };
    case m.MATH_SQRT:
      return e.length === 0 || e[0].type !== "number" ? { success: !1, error: "sqrt requires a number" } : { success: !0, value: { type: "number", value: Math.sqrt(e[0].value) } };
    case m.MATH_POW:
      return e.length < 2 || e[0].type !== "number" || e[1].type !== "number" ? { success: !1, error: "pow requires 2 numbers" } : { success: !0, value: { type: "number", value: Math.pow(e[0].value, e[1].value) } };
    case m.MATH_ABS:
      return e.length === 0 || e[0].type !== "number" ? { success: !1, error: "abs requires a number" } : { success: !0, value: { type: "number", value: Math.abs(e[0].value) } };
    case m.MATH_FLOOR:
      return e.length === 0 || e[0].type !== "number" ? { success: !1, error: "floor requires a number" } : { success: !0, value: { type: "number", value: Math.floor(e[0].value) } };
    case m.MATH_CEIL:
      return e.length === 0 || e[0].type !== "number" ? { success: !1, error: "ceil requires a number" } : { success: !0, value: { type: "number", value: Math.ceil(e[0].value) } };
    case m.MATH_ROUND:
      return e.length === 0 || e[0].type !== "number" ? { success: !1, error: "round requires a number" } : { success: !0, value: { type: "number", value: Math.round(e[0].value) } };
    case m.MATH_RANDOM:
      return { success: !0, value: { type: "number", value: Math.random() } };
    case m.MATH_MIN: {
      const s = e.filter((r) => r.type === "number").map((r) => r.value);
      return s.length === 0 ? { success: !1, error: "min requires at least 1 number" } : { success: !0, value: { type: "number", value: Math.min(...s) } };
    }
    case m.MATH_MAX: {
      const s = e.filter((r) => r.type === "number").map((r) => r.value);
      return s.length === 0 ? { success: !1, error: "max requires at least 1 number" } : { success: !0, value: { type: "number", value: Math.max(...s) } };
    }
    case m.MATH_LOG:
      return e.length === 0 || e[0].type !== "number" ? { success: !1, error: "log requires a number" } : { success: !0, value: { type: "number", value: Math.log(e[0].value) } };
    case m.MATH_EXP:
      return e.length === 0 || e[0].type !== "number" ? { success: !1, error: "exp requires a number" } : { success: !0, value: { type: "number", value: Math.exp(e[0].value) } };
    case m.STRING_LENGTH:
      return e.length === 0 || e[0].type !== "string" ? { success: !1, error: "length requires a string" } : { success: !0, value: { type: "number", value: e[0].value.length } };
    case m.STRING_UPPER:
      return e.length === 0 || e[0].type !== "string" ? { success: !1, error: "upper requires a string" } : { success: !0, value: { type: "string", value: e[0].value.toUpperCase() } };
    case m.STRING_LOWER:
      return e.length === 0 || e[0].type !== "string" ? { success: !1, error: "lower requires a string" } : { success: !0, value: { type: "string", value: e[0].value.toLowerCase() } };
    case m.STRING_SPLIT:
      return e.length < 2 || e[0].type !== "string" || e[1].type !== "string" ? { success: !1, error: "split requires 2 strings" } : {
        success: !0,
        value: { type: "array", value: e[0].value.split(e[1].value).map((r) => ({ type: "string", value: r })) }
      };
    case m.STRING_JOIN:
      return e.length < 2 || e[0].type !== "array" || e[1].type !== "string" ? { success: !1, error: "join requires an array and separator string" } : { success: !0, value: { type: "string", value: e[0].value.map((r) => P(r)).join(e[1].value) } };
    case m.STRING_TRIM:
      return e.length === 0 || e[0].type !== "string" ? { success: !1, error: "trim requires a string" } : { success: !0, value: { type: "string", value: e[0].value.trim() } };
    case m.STRING_REPLACE:
      return e.length < 3 || e[0].type !== "string" || e[1].type !== "string" || e[2].type !== "string" ? { success: !1, error: "replace requires 3 strings" } : { success: !0, value: { type: "string", value: e[0].value.replace(e[1].value, e[2].value) } };
    case m.STRING_CONTAINS:
      return e.length < 2 || e[0].type !== "string" || e[1].type !== "string" ? { success: !1, error: "contains requires 2 strings" } : { success: !0, value: { type: "boolean", value: e[0].value.includes(e[1].value) } };
    case m.STRING_STARTS_WITH:
      return e.length < 2 || e[0].type !== "string" || e[1].type !== "string" ? { success: !1, error: "starts_with requires 2 strings" } : { success: !0, value: { type: "boolean", value: e[0].value.startsWith(e[1].value) } };
    case m.STRING_ENDS_WITH:
      return e.length < 2 || e[0].type !== "string" || e[1].type !== "string" ? { success: !1, error: "ends_with requires 2 strings" } : { success: !0, value: { type: "boolean", value: e[0].value.endsWith(e[1].value) } };
    case m.STRING_SUBSTR:
      return e.length < 3 || e[0].type !== "string" || e[1].type !== "number" || e[2].type !== "number" ? { success: !1, error: "substr requires string, start, length" } : { success: !0, value: { type: "string", value: e[0].value.substr(e[1].value, e[2].value) } };
    case m.STRING_CHAR_AT: {
      if (e.length < 2 || e[0].type !== "string" || e[1].type !== "number")
        return { success: !1, error: "char_at requires string, index" };
      const s = e[0].value.charAt(e[1].value);
      return { success: !0, value: s ? { type: "string", value: s } : { type: "null" } };
    }
    case m.STRING_INDEX_OF:
      return e.length < 2 || e[0].type !== "string" || e[1].type !== "string" ? { success: !1, error: "index_of requires 2 strings" } : { success: !0, value: { type: "number", value: e[0].value.indexOf(e[1].value) } };
    case m.ARRAY_LENGTH:
      return e.length === 0 || e[0].type !== "array" ? { success: !1, error: "length requires an array" } : { success: !0, value: { type: "number", value: e[0].value.length } };
    case m.ARRAY_PUSH:
      return e.length < 2 || e[0].type !== "array" ? { success: !1, error: "push requires array and value" } : (e[0].value.push(e[1]), { success: !0, value: { type: "number", value: e[0].value.length } });
    case m.ARRAY_POP:
      return e.length === 0 || e[0].type !== "array" ? { success: !1, error: "pop requires an array" } : { success: !0, value: e[0].value.pop() ?? { type: "null" } };
    case m.ARRAY_INCLUDES:
      return e.length < 2 || e[0].type !== "array" ? { success: !1, error: "includes requires array and value" } : { success: !0, value: { type: "boolean", value: e[0].value.some((r) => j(r, e[1])) } };
    case m.ARRAY_REVERSE:
      return e.length === 0 || e[0].type !== "array" ? { success: !1, error: "reverse requires an array" } : { success: !0, value: { type: "array", value: [...e[0].value].reverse() } };
    case m.JSON_PARSE: {
      if (e.length === 0 || e[0].type !== "string") return { success: !1, error: "parse requires a string" };
      try {
        const s = JSON.parse(e[0].value);
        return { success: !0, value: L(s) };
      } catch {
        return { success: !1, error: "Invalid JSON" };
      }
    }
    case m.JSON_STRINGIFY: {
      if (e.length === 0) return { success: !1, error: "stringify requires a value" };
      try {
        const s = T(e[0]);
        return { success: !0, value: { type: "string", value: JSON.stringify(s) } };
      } catch {
        return { success: !1, error: "Cannot stringify value" };
      }
    }
    case m.FS_READ: {
      if (e.length === 0 || e[0].type !== "string") return { success: !1, error: "read requires a path" };
      const s = O.get(e[0].value);
      return s === void 0 ? { success: !0, value: { type: "null" } } : { success: !0, value: { type: "string", value: s } };
    }
    case m.FS_WRITE:
      return e.length < 2 || e[0].type !== "string" || e[1].type !== "string" ? { success: !1, error: "write requires path and content" } : (O.set(e[0].value, e[1].value), { success: !0, value: { type: "boolean", value: !0 } });
    case m.FS_DELETE:
      return e.length === 0 || e[0].type !== "string" ? { success: !1, error: "delete requires a path" } : { success: !0, value: { type: "boolean", value: O.delete(e[0].value) } };
    case m.FS_EXISTS:
      return e.length === 0 || e[0].type !== "string" ? { success: !1, error: "exists requires a path" } : { success: !0, value: { type: "boolean", value: O.has(e[0].value) } };
    case m.FS_LIST: {
      if (e.length === 0 || e[0].type !== "string") return { success: !1, error: "list requires a path" };
      const s = e[0].value.endsWith("/") ? e[0].value : e[0].value + "/", r = [];
      for (const i of O.keys())
        if (i.startsWith(s)) {
          const p = i.slice(s.length).split("/")[0];
          p && !r.some((u) => u.type === "string" && u.value === p) && r.push({ type: "string", value: p });
        }
      return { success: !0, value: { type: "array", value: r } };
    }
    case m.TIME_NOW:
      return { success: !0, value: { type: "number", value: Date.now() } };
    case m.TIME_SET_TIMEOUT:
      return { success: !0, value: { type: "number", value: G++ } };
    case m.MEMORY_ALLOC: {
      if (e.length === 0 || e[0].type !== "number") return { success: !1, error: "allocMemory requires size (number)" };
      const s = Math.floor(e[0].value);
      if (s <= 0 || s > 1024 * 1024 * 64) return { success: !1, error: "Invalid memory size (1 - 64MB)" };
      const r = B++;
      return d.set(r, new ArrayBuffer(s)), { success: !0, value: { type: "number", value: r } };
    }
    case m.MEMORY_READ: {
      if (e.length < 3 || e[0].type !== "number" || e[1].type !== "number" || e[2].type !== "number")
        return { success: !1, error: "readMemory(handle, offset, size)" };
      const s = d.get(e[0].value);
      if (!s) return { success: !1, error: "Invalid memory handle" };
      const r = Math.floor(e[1].value), i = Math.floor(e[2].value);
      if (r < 0 || r + i > s.byteLength) return { success: !1, error: "Memory access out of bounds" };
      const c = new Uint8Array(s, r, i), p = [];
      for (let u = 0; u < i; u++)
        p.push({ type: "number", value: c[u] });
      return { success: !0, value: { type: "array", value: p } };
    }
    case m.MEMORY_WRITE: {
      if (e.length < 3 || e[0].type !== "number" || e[1].type !== "number" || e[2].type !== "array")
        return { success: !1, error: "writeMemory(handle, offset, bytes[])" };
      const s = d.get(e[0].value);
      if (!s) return { success: !1, error: "Invalid memory handle" };
      const r = Math.floor(e[1].value), i = e[2].value;
      if (r < 0 || r + i.length > s.byteLength) return { success: !1, error: "Memory access out of bounds" };
      const c = new Uint8Array(s, r, i.length);
      for (let p = 0; p < i.length; p++) {
        const u = i[p];
        c[p] = u.type === "number" ? u.value & 255 : 0;
      }
      return { success: !0, value: { type: "number", value: i.length } };
    }
    case m.MEMORY_FREE:
      return e.length === 0 || e[0].type !== "number" ? { success: !1, error: "freeMemory requires handle" } : { success: !0, value: { type: "boolean", value: d.delete(e[0].value) } };
    case m.MEMORY_SIZE: {
      if (e.length === 0 || e[0].type !== "number") return { success: !1, error: "memorySize requires handle" };
      const s = d.get(e[0].value);
      return s ? { success: !0, value: { type: "number", value: s.byteLength } } : { success: !1, error: "Invalid memory handle" };
    }
    case m.MEMORY_COPY: {
      if (e.length < 5) return { success: !1, error: "memoryCopy(srcHandle, srcOffset, dstHandle, dstOffset, size)" };
      const s = d.get(e[0].value), r = d.get(e[2].value);
      if (!s || !r) return { success: !1, error: "Invalid memory handle" };
      const i = Math.floor(e[1].value), c = Math.floor(e[3].value), p = Math.floor(e[4].value);
      if (i + p > s.byteLength || c + p > r.byteLength)
        return { success: !1, error: "Memory copy out of bounds" };
      const u = new Uint8Array(s, i, p);
      return new Uint8Array(r, c, p).set(u), { success: !0, value: { type: "number", value: p } };
    }
    default:
      return { success: !1, error: `Unknown syscall: 0x${n.toString(16)}` };
  }
}
function P(n) {
  switch (n.type) {
    case "null":
      return "null";
    case "boolean":
      return n.value ? "true" : "false";
    case "number":
      return String(n.value);
    case "string":
      return n.value;
    case "array":
      return "[" + n.value.map(P).join(", ") + "]";
    case "object":
      return "{" + Array.from(n.value.entries()).map(([t, s]) => `${t}: ${P(s)}`).join(", ") + "}";
    case "function":
      return `<fn ${n.value.name}>`;
    case "closure":
      return `<closure ${n.value.function.name}>`;
    case "native":
      return "<native fn>";
    case "ui_node":
      return `<ui:${n.value.type}>`;
    case "module":
      return `<module ${n.value.name}>`;
  }
}
function j(n, e) {
  return n.type !== e.type ? !1 : n.type === "null" ? !0 : n.type === "boolean" || n.type === "number" || n.type === "string" ? n.value === e.value : n === e;
}
function L(n) {
  if (n == null) return { type: "null" };
  if (typeof n == "boolean") return { type: "boolean", value: n };
  if (typeof n == "number") return { type: "number", value: n };
  if (typeof n == "string") return { type: "string", value: n };
  if (Array.isArray(n)) return { type: "array", value: n.map(L) };
  if (typeof n == "object") {
    const e = /* @__PURE__ */ new Map();
    for (const [t, s] of Object.entries(n))
      e.set(t, L(s));
    return { type: "object", value: e };
  }
  return { type: "null" };
}
function T(n) {
  switch (n.type) {
    case "null":
      return null;
    case "boolean":
      return n.value;
    case "number":
      return n.value;
    case "string":
      return n.value;
    case "array":
      return n.value.map(T);
    case "object": {
      const e = {};
      for (const [t, s] of n.value.entries())
        e[t] = T(s);
      return e;
    }
    default:
      return null;
  }
}
function b(n, e) {
  const t = /* @__PURE__ */ new Map();
  switch (n) {
    case "core":
      $(t);
      break;
    case "math":
      q(t);
      break;
    case "string":
      W(t);
      break;
    case "array":
      Q(t);
      break;
    case "ui":
    case "sebian":
      V(t, e);
      break;
    case "fs":
      z(t);
      break;
    case "net":
      K(t);
      break;
    case "time":
      J(t);
      break;
    case "memory":
      X(t);
      break;
  }
  return { name: n, exports: t, loaded: !0 };
}
function $(n, e) {
  n.set("print", h((t) => {
    const s = t.map((r) => k(r)).join(" ");
    return console.log("[Sebian]", s), { type: "null" };
  })), n.set("type", h((t) => t.length === 0 ? { type: "null" } : { type: "string", value: t[0].type })), n.set("len", h((t) => {
    if (t.length === 0) return { type: "null" };
    const s = t[0];
    return s.type === "string" ? { type: "number", value: s.value.length } : s.type === "array" ? { type: "number", value: s.value.length } : s.type === "object" ? { type: "number", value: s.value.size } : { type: "null" };
  })), n.set("str", h((t) => t.length === 0 ? { type: "string", value: "" } : { type: "string", value: k(t[0]) })), n.set("num", h((t) => {
    if (t.length === 0) return { type: "null" };
    const s = t[0];
    if (s.type === "number") return s;
    if (s.type === "string") {
      const r = parseFloat(s.value);
      return isNaN(r) ? { type: "null" } : { type: "number", value: r };
    }
    return s.type === "boolean" ? { type: "number", value: s.value ? 1 : 0 } : { type: "null" };
  })), n.set("bool", h((t) => t.length === 0 ? { type: "boolean", value: !1 } : { type: "boolean", value: Z(t[0]) })), n.set("keys", h((t) => t.length === 0 || t[0].type !== "object" ? { type: "array", value: [] } : { type: "array", value: Array.from(t[0].value.keys()).map((r) => ({ type: "string", value: r })) })), n.set("values", h((t) => t.length === 0 || t[0].type !== "object" ? { type: "array", value: [] } : { type: "array", value: Array.from(t[0].value.values()) })), n.set("range", h((t) => {
    if (t.length === 0 || t[0].type !== "number") return { type: "array", value: [] };
    const s = t.length > 1 && t[1].type === "number" ? t[1].value : 0, r = t[0].value, i = t.length > 2 && t[2].type === "number" ? t[2].value : 1, c = [];
    for (let p = s; i > 0 ? p < r : p > r; p += i)
      c.push({ type: "number", value: p });
    return { type: "array", value: c };
  }));
}
function q(n) {
  n.set("PI", { type: "number", value: Math.PI }), n.set("E", { type: "number", value: Math.E }), n.set("TAU", { type: "number", value: Math.PI * 2 }), n.set("INFINITY", { type: "number", value: 1 / 0 }), n.set("abs", h((e) => e.length === 0 || e[0].type !== "number" ? { type: "null" } : { type: "number", value: Math.abs(e[0].value) })), n.set("floor", h((e) => e.length === 0 || e[0].type !== "number" ? { type: "null" } : { type: "number", value: Math.floor(e[0].value) })), n.set("ceil", h((e) => e.length === 0 || e[0].type !== "number" ? { type: "null" } : { type: "number", value: Math.ceil(e[0].value) })), n.set("round", h((e) => e.length === 0 || e[0].type !== "number" ? { type: "null" } : { type: "number", value: Math.round(e[0].value) })), n.set("sqrt", h((e) => e.length === 0 || e[0].type !== "number" ? { type: "null" } : { type: "number", value: Math.sqrt(e[0].value) })), n.set("pow", h((e) => e.length < 2 || e[0].type !== "number" || e[1].type !== "number" ? { type: "null" } : { type: "number", value: Math.pow(e[0].value, e[1].value) })), n.set("sin", h((e) => e.length === 0 || e[0].type !== "number" ? { type: "null" } : { type: "number", value: Math.sin(e[0].value) })), n.set("cos", h((e) => e.length === 0 || e[0].type !== "number" ? { type: "null" } : { type: "number", value: Math.cos(e[0].value) })), n.set("tan", h((e) => e.length === 0 || e[0].type !== "number" ? { type: "null" } : { type: "number", value: Math.tan(e[0].value) })), n.set("asin", h((e) => e.length === 0 || e[0].type !== "number" ? { type: "null" } : { type: "number", value: Math.asin(e[0].value) })), n.set("acos", h((e) => e.length === 0 || e[0].type !== "number" ? { type: "null" } : { type: "number", value: Math.acos(e[0].value) })), n.set("atan", h((e) => e.length === 0 || e[0].type !== "number" ? { type: "null" } : { type: "number", value: Math.atan(e[0].value) })), n.set("atan2", h((e) => e.length < 2 || e[0].type !== "number" || e[1].type !== "number" ? { type: "null" } : { type: "number", value: Math.atan2(e[0].value, e[1].value) })), n.set("log", h((e) => e.length === 0 || e[0].type !== "number" ? { type: "null" } : { type: "number", value: Math.log(e[0].value) })), n.set("log10", h((e) => e.length === 0 || e[0].type !== "number" ? { type: "null" } : { type: "number", value: Math.log10(e[0].value) })), n.set("log2", h((e) => e.length === 0 || e[0].type !== "number" ? { type: "null" } : { type: "number", value: Math.log2(e[0].value) })), n.set("exp", h((e) => e.length === 0 || e[0].type !== "number" ? { type: "null" } : { type: "number", value: Math.exp(e[0].value) })), n.set("random", h(() => ({ type: "number", value: Math.random() }))), n.set("randint", h((e) => {
    if (e.length < 2 || e[0].type !== "number" || e[1].type !== "number")
      return { type: "null" };
    const t = Math.floor(e[0].value), s = Math.floor(e[1].value);
    return { type: "number", value: Math.floor(Math.random() * (s - t + 1)) + t };
  })), n.set("min", h((e) => {
    const t = e.filter((s) => s.type === "number").map((s) => s.value);
    return t.length === 0 ? { type: "null" } : { type: "number", value: Math.min(...t) };
  })), n.set("max", h((e) => {
    const t = e.filter((s) => s.type === "number").map((s) => s.value);
    return t.length === 0 ? { type: "null" } : { type: "number", value: Math.max(...t) };
  })), n.set("clamp", h((e) => e.length < 3 || e[0].type !== "number" || e[1].type !== "number" || e[2].type !== "number" ? { type: "null" } : { type: "number", value: Math.min(Math.max(e[0].value, e[1].value), e[2].value) })), n.set("sign", h((e) => e.length === 0 || e[0].type !== "number" ? { type: "null" } : { type: "number", value: Math.sign(e[0].value) }));
}
function W(n) {
  n.set("char_code_at", h((e) => e.length < 2 || e[0].type !== "string" || e[1].type !== "number" ? { type: "null" } : { type: "number", value: e[0].value.charCodeAt(e[1].value) })), n.set("from_char_code", h((e) => e.length === 0 || e[0].type !== "number" ? { type: "string", value: "" } : { type: "string", value: String.fromCharCode(e[0].value) })), n.set("is_alpha", h((e) => e.length === 0 || e[0].type !== "string" ? { type: "boolean", value: !1 } : { type: "boolean", value: /^[A-Za-z]$/.test(e[0].value) })), n.set("is_digit", h((e) => e.length === 0 || e[0].type !== "string" ? { type: "boolean", value: !1 } : { type: "boolean", value: /^[0-9]$/.test(e[0].value) })), n.set("slice", h((e) => e.length < 3 || e[0].type !== "string" || e[1].type !== "number" || e[2].type !== "number" ? { type: "string", value: "" } : { type: "string", value: e[0].value.slice(e[1].value, e[2].value) })), n.set("split_lines", h((e) => e.length === 0 || e[0].type !== "string" ? { type: "array", value: [] } : { type: "array", value: e[0].value.split(/\r?\n/).map((t) => ({ type: "string", value: t })) })), n.set("upper", h((e) => e.length === 0 || e[0].type !== "string" ? { type: "null" } : { type: "string", value: e[0].value.toUpperCase() })), n.set("lower", h((e) => e.length === 0 || e[0].type !== "string" ? { type: "null" } : { type: "string", value: e[0].value.toLowerCase() })), n.set("trim", h((e) => e.length === 0 || e[0].type !== "string" ? { type: "null" } : { type: "string", value: e[0].value.trim() })), n.set("split", h((e) => e.length < 2 || e[0].type !== "string" || e[1].type !== "string" ? { type: "array", value: [] } : { type: "array", value: e[0].value.split(e[1].value).map((s) => ({ type: "string", value: s })) })), n.set("join", h((e) => e.length < 2 || e[0].type !== "array" || e[1].type !== "string" ? { type: "string", value: "" } : { type: "string", value: e[0].value.map((s) => k(s)).join(e[1].value) })), n.set("replace", h((e) => e.length < 3 || e[0].type !== "string" || e[1].type !== "string" || e[2].type !== "string" ? { type: "null" } : { type: "string", value: e[0].value.split(e[1].value).join(e[2].value) })), n.set("contains", h((e) => e.length < 2 || e[0].type !== "string" || e[1].type !== "string" ? { type: "boolean", value: !1 } : { type: "boolean", value: e[0].value.includes(e[1].value) })), n.set("starts_with", h((e) => e.length < 2 || e[0].type !== "string" || e[1].type !== "string" ? { type: "boolean", value: !1 } : { type: "boolean", value: e[0].value.startsWith(e[1].value) })), n.set("ends_with", h((e) => e.length < 2 || e[0].type !== "string" || e[1].type !== "string" ? { type: "boolean", value: !1 } : { type: "boolean", value: e[0].value.endsWith(e[1].value) })), n.set("substr", h((e) => {
    if (e.length < 2 || e[0].type !== "string" || e[1].type !== "number")
      return { type: "null" };
    const t = e[1].value, s = e.length > 2 && e[2].type === "number" ? e[2].value : void 0;
    return { type: "string", value: e[0].value.substr(t, s) };
  })), n.set("char_at", h((e) => {
    if (e.length < 2 || e[0].type !== "string" || e[1].type !== "number")
      return { type: "null" };
    const t = e[0].value.charAt(e[1].value);
    return t ? { type: "string", value: t } : { type: "null" };
  })), n.set("index_of", h((e) => e.length < 2 || e[0].type !== "string" || e[1].type !== "string" ? { type: "number", value: -1 } : { type: "number", value: e[0].value.indexOf(e[1].value) })), n.set("repeat", h((e) => e.length < 2 || e[0].type !== "string" || e[1].type !== "number" ? { type: "null" } : { type: "string", value: e[0].value.repeat(Math.floor(e[1].value)) })), n.set("pad_start", h((e) => {
    if (e.length < 2 || e[0].type !== "string" || e[1].type !== "number")
      return { type: "null" };
    const t = e.length > 2 && e[2].type === "string" ? e[2].value : " ";
    return { type: "string", value: e[0].value.padStart(e[1].value, t) };
  })), n.set("pad_end", h((e) => {
    if (e.length < 2 || e[0].type !== "string" || e[1].type !== "number")
      return { type: "null" };
    const t = e.length > 2 && e[2].type === "string" ? e[2].value : " ";
    return { type: "string", value: e[0].value.padEnd(e[1].value, t) };
  }));
}
function Q(n) {
  n.set("push", h((e) => e.length < 2 || e[0].type !== "array" ? { type: "null" } : (e[0].value.push(e[1]), { type: "number", value: e[0].value.length }))), n.set("pop", h((e) => e.length === 0 || e[0].type !== "array" ? { type: "null" } : e[0].value.pop() ?? { type: "null" })), n.set("shift", h((e) => e.length === 0 || e[0].type !== "array" ? { type: "null" } : e[0].value.shift() ?? { type: "null" })), n.set("unshift", h((e) => e.length < 2 || e[0].type !== "array" ? { type: "null" } : (e[0].value.unshift(e[1]), { type: "number", value: e[0].value.length }))), n.set("slice", h((e) => {
    if (e.length < 2 || e[0].type !== "array" || e[1].type !== "number")
      return { type: "array", value: [] };
    const t = e[1].value, s = e.length > 2 && e[2].type === "number" ? e[2].value : void 0;
    return { type: "array", value: e[0].value.slice(t, s) };
  })), n.set("concat", h((e) => {
    const t = [];
    for (const s of e)
      s.type === "array" ? t.push(...s.value) : t.push(s);
    return { type: "array", value: t };
  })), n.set("reverse", h((e) => e.length === 0 || e[0].type !== "array" ? { type: "array", value: [] } : { type: "array", value: [...e[0].value].reverse() })), n.set("includes", h((e) => e.length < 2 || e[0].type !== "array" ? { type: "boolean", value: !1 } : { type: "boolean", value: e[0].value.some((s) => g(s, e[1])) })), n.set("index_of", h((e) => e.length < 2 || e[0].type !== "array" ? { type: "number", value: -1 } : { type: "number", value: e[0].value.findIndex((s) => g(s, e[1])) })), n.set("fill", h((e) => {
    if (e.length < 2 || e[0].type !== "number") return { type: "array", value: [] };
    const t = e[0].value, s = e[1];
    return { type: "array", value: Array(Math.floor(t)).fill(s) };
  }));
}
function V(n, e) {
  for (const i of [
    "nav",
    "header",
    "footer",
    "section",
    "card",
    "grid",
    "sidebar",
    "form",
    "modal",
    "table",
    "badge",
    "button",
    "buttons",
    "input",
    "inputs",
    "text",
    "image",
    "container",
    "containers"
  ])
    n.set(i, { type: "string", value: i });
  n.set("tracker", {
    type: "object",
    value: /* @__PURE__ */ new Map([
      ["count", { type: "number", value: 0 }],
      ["up", h(() => ({ type: "null" }))],
      ["down", h(() => ({ type: "null" }))]
    ])
  }), n.set("create", h((i) => i.length === 0 || i[0].type !== "string" ? { type: "null" } : { type: "ui_node", value: {
    id: "seb_" + Math.random().toString(36).substr(2, 9),
    type: i[0].value,
    props: /* @__PURE__ */ new Map(),
    children: [],
    eventHandlers: /* @__PURE__ */ new Map(),
    parent: null
  } })), n.set("set_prop", h((i) => i.length < 3 || i[0].type !== "ui_node" || i[1].type !== "string" ? { type: "null" } : (i[0].value.props.set(i[1].value, i[2]), i[0]))), n.set("append", h((i) => i.length < 2 || i[0].type !== "ui_node" || i[1].type !== "ui_node" ? { type: "null" } : (i[1].value.parent = i[0].value, i[0].value.children.push(i[1].value), i[0]))), n.set("render", h((i) => i.length === 0 || i[0].type !== "ui_node" ? { type: "null" } : (e.renderUI(i[0].value), { type: "boolean", value: !0 })));
  const t = /* @__PURE__ */ new Map();
  n.set("state", {
    type: "object",
    value: /* @__PURE__ */ new Map([
      ["create", h((i) => {
        var u;
        const c = ((u = i[0]) == null ? void 0 : u.type) === "object" ? i[0].value : /* @__PURE__ */ new Map(), p = `state_${t.size + 1}`;
        return t.set(p, new Map(c)), { type: "object", value: /* @__PURE__ */ new Map([["id", { type: "string", value: p }]]) };
      })],
      ["set", h((i) => {
        var u, o;
        if (((u = i[0]) == null ? void 0 : u.type) !== "object" || ((o = i[1]) == null ? void 0 : o.type) !== "string") return { type: "boolean", value: !1 };
        const c = i[0].value.get("id"), p = (c == null ? void 0 : c.type) === "string" ? t.get(c.value) : void 0;
        return p ? (p.set(i[1].value, i[2]), { type: "boolean", value: !0 }) : { type: "boolean", value: !1 };
      })],
      ["get", h((i) => {
        var u, o;
        if (((u = i[0]) == null ? void 0 : u.type) !== "object" || ((o = i[1]) == null ? void 0 : o.type) !== "string") return { type: "null" };
        const c = i[0].value.get("id"), p = (c == null ? void 0 : c.type) === "string" ? t.get(c.value) : void 0;
        return (p == null ? void 0 : p.get(i[1].value)) ?? { type: "null" };
      })]
    ])
  });
  let s = "/";
  const r = /* @__PURE__ */ new Map();
  n.set("router", {
    type: "object",
    value: /* @__PURE__ */ new Map([
      ["page", h((i) => {
        var c;
        return ((c = i[0]) == null ? void 0 : c.type) === "string" && r.set(i[0].value, i[1] ?? { type: "null" }), { type: "boolean", value: !0 };
      })],
      ["navigate", h((i) => {
        var c;
        return ((c = i[0]) == null ? void 0 : c.type) === "string" && (s = i[0].value), { type: "string", value: s };
      })],
      ["current", h(() => ({ type: "string", value: s }))]
    ])
  });
}
function z(n) {
  const e = /* @__PURE__ */ new Map();
  n.set("read", h((t) => {
    if (t.length === 0 || t[0].type !== "string") return { type: "null" };
    const s = e.get(t[0].value);
    return s === void 0 ? { type: "null" } : { type: "string", value: s };
  })), n.set("write", h((t) => t.length < 2 || t[0].type !== "string" || t[1].type !== "string" ? { type: "boolean", value: !1 } : (e.set(t[0].value, t[1].value), { type: "boolean", value: !0 }))), n.set("delete", h((t) => t.length === 0 || t[0].type !== "string" ? { type: "boolean", value: !1 } : { type: "boolean", value: e.delete(t[0].value) })), n.set("exists", h((t) => t.length === 0 || t[0].type !== "string" ? { type: "boolean", value: !1 } : { type: "boolean", value: e.has(t[0].value) })), n.set("list", h((t) => {
    if (t.length === 0 || t[0].type !== "string") return { type: "array", value: [] };
    const s = t[0].value.endsWith("/") ? t[0].value : t[0].value + "/", r = [];
    for (const i of e.keys())
      if (i.startsWith(s)) {
        const p = i.slice(s.length).split("/")[0];
        p && !r.some((u) => u.type === "string" && u.value === p) && r.push({ type: "string", value: p });
      }
    return { type: "array", value: r };
  }));
}
function K(n) {
  n.set("fetch", h((t) => ({ type: "null" })));
  const e = /* @__PURE__ */ new Map();
  n.set("server", {
    type: "object",
    value: /* @__PURE__ */ new Map([
      ["route", h((t) => t.length >= 3 && t[0].type === "string" && t[1].type === "string" ? (e.set(`${t[0].value}:${t[1].value}`, t[2]), { type: "boolean", value: !0 }) : { type: "boolean", value: !1 })],
      ["respond", h((t) => {
        var r;
        const s = ((r = t[0]) == null ? void 0 : r.type) === "number" ? t[0].value : 200;
        return {
          type: "object",
          value: /* @__PURE__ */ new Map([
            ["status", { type: "number", value: s }],
            ["body", t[1] ?? { type: "null" }]
          ])
        };
      })]
    ])
  });
}
function J(n) {
  n.set("now", h(() => ({ type: "number", value: Date.now() }))), n.set("timestamp", h(() => ({ type: "number", value: Math.floor(Date.now() / 1e3) }))), n.set("format", h((e) => e.length === 0 || e[0].type !== "number" ? { type: "string", value: (/* @__PURE__ */ new Date()).toISOString() } : { type: "string", value: new Date(e[0].value).toISOString() }));
}
const v = /* @__PURE__ */ new Map();
let Y = 1;
function X(n) {
  n.set("alloc", h((e) => {
    if (e.length === 0 || e[0].type !== "number") return { type: "null" };
    const t = Math.floor(e[0].value);
    if (t <= 0 || t > 64 * 1024 * 1024) return { type: "null" };
    const s = Y++;
    return v.set(s, new ArrayBuffer(t)), { type: "number", value: s };
  })), n.set("read", h((e) => {
    if (e.length < 3 || e[0].type !== "number" || e[1].type !== "number" || e[2].type !== "number") return { type: "null" };
    const t = v.get(e[0].value);
    if (!t) return { type: "null" };
    const s = Math.floor(e[1].value), r = Math.floor(e[2].value);
    if (s < 0 || s + r > t.byteLength) return { type: "null" };
    const i = new Uint8Array(t, s, r);
    return { type: "array", value: Array.from(i).map((c) => ({ type: "number", value: c })) };
  })), n.set("write", h((e) => {
    if (e.length < 3 || e[0].type !== "number" || e[1].type !== "number" || e[2].type !== "array") return { type: "null" };
    const t = v.get(e[0].value);
    if (!t) return { type: "null" };
    const s = Math.floor(e[1].value), r = e[2].value;
    if (s < 0 || s + r.length > t.byteLength) return { type: "null" };
    const i = new Uint8Array(t, s, r.length);
    for (let c = 0; c < r.length; c++) {
      const p = r[c];
      i[c] = p.type === "number" ? p.value & 255 : 0;
    }
    return { type: "number", value: r.length };
  })), n.set("free", h((e) => e.length === 0 || e[0].type !== "number" ? { type: "boolean", value: !1 } : { type: "boolean", value: v.delete(e[0].value) })), n.set("size", h((e) => {
    if (e.length === 0 || e[0].type !== "number") return { type: "null" };
    const t = v.get(e[0].value);
    return t ? { type: "number", value: t.byteLength } : { type: "null" };
  })), n.set("readInt32", h((e) => {
    if (e.length < 2 || e[0].type !== "number" || e[1].type !== "number") return { type: "null" };
    const t = v.get(e[0].value);
    if (!t) return { type: "null" };
    const s = Math.floor(e[1].value);
    return s < 0 || s + 4 > t.byteLength ? { type: "null" } : { type: "number", value: new DataView(t).getInt32(s, !0) };
  })), n.set("writeInt32", h((e) => {
    if (e.length < 3 || e[0].type !== "number" || e[1].type !== "number" || e[2].type !== "number") return { type: "null" };
    const t = v.get(e[0].value);
    if (!t) return { type: "null" };
    const s = Math.floor(e[1].value);
    return s < 0 || s + 4 > t.byteLength ? { type: "null" } : (new DataView(t).setInt32(s, e[2].value, !0), { type: "boolean", value: !0 });
  })), n.set("readFloat64", h((e) => {
    if (e.length < 2 || e[0].type !== "number" || e[1].type !== "number") return { type: "null" };
    const t = v.get(e[0].value);
    if (!t) return { type: "null" };
    const s = Math.floor(e[1].value);
    return s < 0 || s + 8 > t.byteLength ? { type: "null" } : { type: "number", value: new DataView(t).getFloat64(s, !0) };
  })), n.set("writeFloat64", h((e) => {
    if (e.length < 3 || e[0].type !== "number" || e[1].type !== "number" || e[2].type !== "number") return { type: "null" };
    const t = v.get(e[0].value);
    if (!t) return { type: "null" };
    const s = Math.floor(e[1].value);
    return s < 0 || s + 8 > t.byteLength ? { type: "null" } : (new DataView(t).setFloat64(s, e[2].value, !0), { type: "boolean", value: !0 });
  })), n.set("copy", h((e) => {
    if (e.length < 5) return { type: "null" };
    const t = v.get(e[0].type === "number" ? e[0].value : -1), s = v.get(e[2].type === "number" ? e[2].value : -1);
    if (!t || !s) return { type: "null" };
    const r = e[1].type === "number" ? Math.floor(e[1].value) : 0, i = e[3].type === "number" ? Math.floor(e[3].value) : 0, c = e[4].type === "number" ? Math.floor(e[4].value) : 0;
    return r + c > t.byteLength || i + c > s.byteLength ? { type: "null" } : (new Uint8Array(s, i, c).set(new Uint8Array(t, r, c)), { type: "number", value: c });
  })), n.set("readString", h((e) => {
    if (e.length < 2 || e[0].type !== "number" || e[1].type !== "number") return { type: "null" };
    const t = v.get(e[0].value);
    if (!t) return { type: "null" };
    const s = Math.floor(e[1].value), r = e.length > 2 && e[2].type === "number" ? Math.floor(e[2].value) : 256, i = new Uint8Array(t, s, Math.min(r, t.byteLength - s));
    let c = "";
    for (let p = 0; p < i.length && i[p] !== 0; p++)
      c += String.fromCharCode(i[p]);
    return { type: "string", value: c };
  })), n.set("writeString", h((e) => {
    if (e.length < 3 || e[0].type !== "number" || e[1].type !== "number" || e[2].type !== "string") return { type: "null" };
    const t = v.get(e[0].value);
    if (!t) return { type: "null" };
    const s = Math.floor(e[1].value), r = e[2].value;
    if (s + r.length + 1 > t.byteLength) return { type: "null" };
    const i = new Uint8Array(t, s, r.length + 1);
    for (let c = 0; c < r.length; c++)
      i[c] = r.charCodeAt(c) & 255;
    return i[r.length] = 0, { type: "number", value: r.length + 1 };
  }));
}
function h(n) {
  return { type: "native", value: n };
}
function k(n) {
  switch (n.type) {
    case "null":
      return "null";
    case "boolean":
      return n.value ? "true" : "false";
    case "number":
      return String(n.value);
    case "string":
      return n.value;
    case "array":
      return "[" + n.value.map(k).join(", ") + "]";
    case "object":
      return "{" + Array.from(n.value.entries()).map(([t, s]) => `${t}: ${k(s)}`).join(", ") + "}";
    case "function":
      return `<fn ${n.value.name}>`;
    case "closure":
      return `<closure ${n.value.function.name}>`;
    case "native":
      return "<native fn>";
    case "ui_node":
      return `<ui:${n.value.type}>`;
    case "module":
      return `<module ${n.value.name}>`;
  }
}
function Z(n) {
  return n.type === "null" ? !1 : n.type === "boolean" ? n.value : n.type === "number" ? n.value !== 0 : n.type === "string" ? n.value.length > 0 : !0;
}
function g(n, e) {
  return n.type !== e.type ? !1 : n.type === "null" ? !0 : n.type === "boolean" || n.type === "number" || n.type === "string" ? n.value === e.value : n === e;
}
class ee {
  constructor(e) {
    f(this, "state");
    f(this, "sandbox");
    f(this, "debug");
    f(this, "eventQueue", []);
    f(this, "heapIdCounter", 0);
    f(this, "gcThreshold", 1e3);
    f(this, "onStateChange");
    f(this, "onOutput");
    f(this, "onUIUpdate");
    f(this, "onBreakpoint");
    this.sandbox = {
      capabilities: /* @__PURE__ */ new Set([
        "core",
        "math",
        "string",
        "array",
        "json",
        "ui",
        "fs",
        "net",
        "time",
        "host",
        "dom",
        "buffer",
        "unsafe_net",
        "server"
      ]),
      maxInstructions: (e == null ? void 0 : e.maxInstructions) ?? 1e7,
      maxStackSize: (e == null ? void 0 : e.maxStackSize) ?? 1e4,
      maxHeapSize: (e == null ? void 0 : e.maxHeapSize) ?? 1e5,
      allowedHosts: (e == null ? void 0 : e.allowedHosts) ?? ["*"]
    }, this.state = this.createInitialState(), this.debug = {
      breakpoints: [],
      stepping: !1,
      stepMode: null,
      watchExpressions: []
    }, this.loadStandardLibrary();
  }
  createInitialState() {
    return {
      stack: [],
      globals: /* @__PURE__ */ new Map(),
      frames: [],
      heap: [],
      modules: /* @__PURE__ */ new Map(),
      uiRoot: null,
      halted: !1,
      paused: !1,
      instructionCount: 0,
      maxInstructions: this.sandbox.maxInstructions
    };
  }
  loadStandardLibrary() {
    let e = null;
    const t = b("core", this);
    if (this.state.modules.set("core", t), this.hasCapability("math")) {
      const r = b("math", this);
      this.state.modules.set("math", r);
    }
    if (this.hasCapability("string")) {
      const r = b("string", this);
      this.state.modules.set("string", r);
    }
    if (this.hasCapability("array")) {
      const r = b("array", this);
      this.state.modules.set("array", r);
    }
    if (this.hasCapability("ui") && (e = b("ui", this), this.state.modules.set("ui", e)), this.hasCapability("fs")) {
      const r = b("fs", this);
      this.state.modules.set("fs", r);
    }
    if (this.hasCapability("net")) {
      const r = b("net", this);
      this.state.modules.set("net", r);
    }
    if (this.hasCapability("time")) {
      const r = b("time", this);
      this.state.modules.set("time", r);
    }
    if (this.hasCapability("buffer")) {
      const r = b("memory", this);
      this.state.modules.set("memory", r);
    }
    const s = this.createSebianVMModule();
    if (this.state.modules.set("Sebian", s), e) {
      const r = /* @__PURE__ */ new Map();
      e.exports.forEach((i, c) => r.set(c, i)), s.exports.forEach((i, c) => r.set(c, i)), this.state.modules.set("sebian", {
        name: "sebian",
        exports: r,
        loaded: !0
      });
    }
  }
  createSebianVMModule() {
    return {
      name: "Sebian",
      exports: /* @__PURE__ */ new Map([
        ["SebianVM", {
          type: "object",
          value: /* @__PURE__ */ new Map([
            ["version", { type: "string", value: "2.0.4" }],
            ["selfHosted", { type: "boolean", value: !0 }]
          ])
        }]
      ]),
      loaded: !0
    };
  }
  hasCapability(e) {
    return this.sandbox.capabilities.has(e);
  }
  getCapabilities() {
    return Array.from(this.sandbox.capabilities);
  }
  // Core execution loop
  run(e) {
    const s = {
      function: {
        name: "<main>",
        arity: 0,
        chunk: e,
        upvalueCount: 0
      },
      upvalues: []
    };
    return this.state.frames.push({
      closure: s,
      ip: 0,
      stackBase: 0,
      returnAddress: 0
    }), this.execute();
  }
  execute() {
    var e, t;
    for (; !this.state.halted && !this.state.paused && this.state.frames.length > 0; ) {
      const s = this.state.frames[this.state.frames.length - 1], r = s.closure.function.chunk;
      if (s.ip >= r.code.length) {
        if (this.state.frames.pop(), this.state.frames.length === 0)
          return { type: "null" };
        continue;
      }
      const i = r.code[s.ip];
      if (this.checkBreakpoint(s, i.line)) {
        this.state.paused = !0, (e = this.onBreakpoint) == null || e.call(this, s, i.line);
        break;
      }
      if (this.state.instructionCount++, this.state.instructionCount > this.state.maxInstructions)
        throw new Error(`Execution limit exceeded: ${this.state.maxInstructions} instructions`);
      if (this.state.stack.length > this.sandbox.maxStackSize)
        throw new Error(`Stack overflow: max ${this.sandbox.maxStackSize} values`);
      s.ip++, this.executeInstruction(i, s, r), (t = this.onStateChange) == null || t.call(this, this.state), this.state.heap.length > this.gcThreshold && this.collectGarbage();
    }
    return this.processEventQueue(), this.state.stack.length > 0 ? this.state.stack[this.state.stack.length - 1] : { type: "null" };
  }
  executeInstruction(e, t, s) {
    var c, p;
    const { opcode: r, operands: i } = e;
    switch (r) {
      case a.OP_PUSH_CONST: {
        const u = s.constants[i[0]];
        this.push(u);
        break;
      }
      case a.OP_POP: {
        this.pop();
        break;
      }
      case a.OP_DUP: {
        const u = this.peek(0);
        this.push(u);
        break;
      }
      case a.OP_SWAP: {
        const u = this.pop(), o = this.pop();
        this.push(u), this.push(o);
        break;
      }
      case a.OP_LOAD_GLOBAL: {
        const u = this.getConstantString(s, i[0]), o = this.state.globals.get(u);
        if (o === void 0)
          throw new Error(`Undefined global variable: ${u}`);
        this.push(o);
        break;
      }
      case a.OP_STORE_GLOBAL: {
        const u = this.getConstantString(s, i[0]), o = this.peek(0);
        this.state.globals.set(u, o);
        break;
      }
      case a.OP_LOAD_LOCAL: {
        const u = i[0], o = this.state.stack[t.stackBase + u];
        this.push(o);
        break;
      }
      case a.OP_STORE_LOCAL: {
        const u = i[0], o = this.peek(0);
        this.state.stack[t.stackBase + u] = o;
        break;
      }
      case a.OP_LOAD_UPVALUE: {
        const u = i[0], o = t.closure.upvalues[u];
        o.closed !== null ? this.push(o.closed) : this.push(this.state.stack[o.location]);
        break;
      }
      case a.OP_STORE_UPVALUE: {
        const u = i[0], o = this.peek(0), y = t.closure.upvalues[u];
        y.closed !== null ? y.closed = o : this.state.stack[y.location] = o;
        break;
      }
      case a.OP_CLOSE_UPVALUE: {
        this.closeUpvalues(this.state.stack.length - 1), this.pop();
        break;
      }
      case a.OP_GET_PROP: {
        const u = this.getConstantString(s, i[0]), o = this.pop();
        if (o.type !== "object" && o.type !== "ui_node" && o.type !== "module")
          throw new Error(`Cannot get property '${u}' of ${o.type}`);
        const E = (o.type === "object" ? o.value : o.type === "ui_node" ? o.value.props : o.value.exports).get(u) ?? { type: "null" };
        this.push(E);
        break;
      }
      case a.OP_SET_PROP: {
        const u = this.getConstantString(s, i[0]), o = this.pop(), y = this.pop();
        if (y.type !== "object" && y.type !== "ui_node" && y.type !== "module")
          throw new Error(`Cannot set property '${u}' of ${y.type}`);
        (y.type === "object" ? y.value : y.type === "ui_node" ? y.value.props : y.value.exports).set(u, o), this.push(y);
        break;
      }
      case a.OP_GET_INDEX: {
        const u = this.pop(), o = this.pop();
        if (o.type === "array" && u.type === "number") {
          const y = o.value[Math.floor(u.value)] ?? { type: "null" };
          this.push(y);
        } else if (o.type === "object" && u.type === "string") {
          const y = o.value.get(u.value) ?? { type: "null" };
          this.push(y);
        } else
          throw new Error(`Cannot index ${o.type} with ${u.type}`);
        break;
      }
      case a.OP_SET_INDEX: {
        const u = this.pop(), o = this.pop(), y = this.pop();
        if (y.type === "array" && o.type === "number")
          y.value[Math.floor(o.value)] = u;
        else if (y.type === "object" && o.type === "string")
          y.value.set(o.value, u);
        else
          throw new Error(`Cannot set index of ${y.type} with ${o.type}`);
        this.push(y);
        break;
      }
      case a.OP_ADD: {
        const u = this.pop(), o = this.pop();
        if (o.type === "number" && u.type === "number")
          this.push({ type: "number", value: o.value + u.value });
        else if (o.type === "string" || u.type === "string")
          this.push({ type: "string", value: this.toString(o) + this.toString(u) });
        else
          throw new Error(`Cannot add ${o.type} and ${u.type}`);
        break;
      }
      case a.OP_SUB: {
        const u = this.pop(), o = this.pop();
        this.assertNumbers(o, u, "-"), this.push({ type: "number", value: o.value - u.value });
        break;
      }
      case a.OP_MUL: {
        const u = this.pop(), o = this.pop();
        this.assertNumbers(o, u, "*"), this.push({ type: "number", value: o.value * u.value });
        break;
      }
      case a.OP_DIV: {
        const u = this.pop(), o = this.pop();
        if (this.assertNumbers(o, u, "/"), u.value === 0)
          throw new Error("Division by zero");
        this.push({ type: "number", value: o.value / u.value });
        break;
      }
      case a.OP_MOD: {
        const u = this.pop(), o = this.pop();
        this.assertNumbers(o, u, "%"), this.push({ type: "number", value: o.value % u.value });
        break;
      }
      case a.OP_NEG: {
        const u = this.pop();
        if (u.type !== "number")
          throw new Error(`Cannot negate ${u.type}`);
        this.push({ type: "number", value: -u.value });
        break;
      }
      case a.OP_POW: {
        const u = this.pop(), o = this.pop();
        this.assertNumbers(o, u, "**"), this.push({ type: "number", value: Math.pow(o.value, u.value) });
        break;
      }
      case a.OP_EQ: {
        const u = this.pop(), o = this.pop();
        this.push({ type: "boolean", value: this.isEqual(o, u) });
        break;
      }
      case a.OP_NEQ: {
        const u = this.pop(), o = this.pop();
        this.push({ type: "boolean", value: !this.isEqual(o, u) });
        break;
      }
      case a.OP_LT: {
        const u = this.pop(), o = this.pop();
        this.assertNumbers(o, u, "<"), this.push({ type: "boolean", value: o.value < u.value });
        break;
      }
      case a.OP_LTE: {
        const u = this.pop(), o = this.pop();
        this.assertNumbers(o, u, "<="), this.push({ type: "boolean", value: o.value <= u.value });
        break;
      }
      case a.OP_GT: {
        const u = this.pop(), o = this.pop();
        this.assertNumbers(o, u, ">"), this.push({ type: "boolean", value: o.value > u.value });
        break;
      }
      case a.OP_GTE: {
        const u = this.pop(), o = this.pop();
        this.assertNumbers(o, u, ">="), this.push({ type: "boolean", value: o.value >= u.value });
        break;
      }
      case a.OP_NOT: {
        const u = this.pop();
        this.push({ type: "boolean", value: !this.isTruthy(u) });
        break;
      }
      case a.OP_AND: {
        const u = this.pop(), o = this.pop();
        this.push(this.isTruthy(o) ? u : o);
        break;
      }
      case a.OP_OR: {
        const u = this.pop(), o = this.pop();
        this.push(this.isTruthy(o) ? o : u);
        break;
      }
      case a.OP_JMP: {
        t.ip = i[0];
        break;
      }
      case a.OP_JMP_IF_FALSE: {
        const u = this.pop();
        this.isTruthy(u) || (t.ip = i[0]);
        break;
      }
      case a.OP_JMP_IF_TRUE: {
        const u = this.pop();
        this.isTruthy(u) && (t.ip = i[0]);
        break;
      }
      case a.OP_LOOP: {
        t.ip -= i[0];
        break;
      }
      case a.OP_CALL: {
        const u = i[0], o = this.peek(u);
        this.callValue(o, u);
        break;
      }
      case a.OP_RET: {
        const u = this.pop();
        for (this.closeUpvalues(t.stackBase), this.state.frames.pop(); this.state.stack.length > t.stackBase; )
          this.pop();
        this.push(u), this.state.frames.length === 0 && (this.state.halted = !0);
        break;
      }
      case a.OP_MAKE_CLOSURE: {
        const u = i[0], o = s.constants[u], y = i[1], E = [];
        for (let A = 0; A < y; A++) {
          const D = i[2 + A * 2] === 1, U = i[3 + A * 2];
          D ? E.push(this.captureUpvalue(t.stackBase + U)) : E.push(t.closure.upvalues[U]);
        }
        const _ = {
          function: o.value,
          upvalues: E
        };
        this.push({ type: "closure", value: _ });
        break;
      }
      case a.OP_MAKE_ARRAY: {
        const u = i[0], o = [];
        for (let y = 0; y < u; y++)
          o.unshift(this.pop());
        this.push({ type: "array", value: o });
        break;
      }
      case a.OP_MAKE_OBJECT: {
        const u = i[0], o = /* @__PURE__ */ new Map();
        for (let y = 0; y < u; y++) {
          const E = this.pop(), _ = this.pop();
          if (_.type !== "string")
            throw new Error("Object key must be a string");
          o.set(_.value, E);
        }
        this.push({ type: "object", value: o });
        break;
      }
      case a.OP_UI_CREATE_NODE: {
        if (!this.hasCapability("ui"))
          throw new Error("UI capability not enabled");
        const u = this.getConstantString(s, i[0]), o = {
          id: this.generateUID(),
          type: u,
          props: /* @__PURE__ */ new Map(),
          children: [],
          eventHandlers: /* @__PURE__ */ new Map(),
          parent: null
        };
        this.push({ type: "ui_node", value: o });
        break;
      }
      case a.OP_UI_SET_PROP: {
        if (!this.hasCapability("ui"))
          throw new Error("UI capability not enabled");
        const u = this.getConstantString(s, i[0]), o = this.pop(), y = this.pop();
        if (y.type !== "ui_node")
          throw new Error("Expected UI node");
        y.value.props.set(u, o), this.push(y);
        break;
      }
      case a.OP_UI_BIND_EVENT: {
        if (!this.hasCapability("ui"))
          throw new Error("UI capability not enabled");
        const u = this.getConstantString(s, i[0]), o = this.pop(), y = this.pop();
        if (y.type !== "ui_node")
          throw new Error("Expected UI node");
        if (o.type !== "closure")
          throw new Error("Event handler must be a function");
        y.value.eventHandlers.set(u, o.value), this.push(y);
        break;
      }
      case a.OP_UI_APPEND: {
        if (!this.hasCapability("ui"))
          throw new Error("UI capability not enabled");
        const u = this.pop(), o = this.pop();
        if (o.type !== "ui_node" || u.type !== "ui_node")
          throw new Error("Expected UI nodes");
        u.value.parent = o.value, o.value.children.push(u.value), this.push(o);
        break;
      }
      case a.OP_UI_RENDER: {
        if (!this.hasCapability("ui"))
          throw new Error("UI capability not enabled");
        const u = this.pop();
        if (u.type !== "ui_node")
          throw new Error("Expected UI node");
        this.state.uiRoot = u.value, (c = this.onUIUpdate) == null || c.call(this, this.state.uiRoot);
        break;
      }
      case a.OP_UI_CLONE: {
        if (!this.hasCapability("ui"))
          throw new Error("UI capability not enabled");
        const u = this.pop();
        if (u.type !== "ui_node")
          throw new Error("Expected UI node");
        const o = this.cloneUINode(u.value);
        this.push({ type: "ui_node", value: o });
        break;
      }
      case a.OP_SYSCALL: {
        const u = i[0], o = i[1], y = [];
        for (let _ = 0; _ < o; _++)
          y.unshift(this.pop());
        const E = H(u, y);
        if (!E.success)
          throw new Error(E.error ?? "Syscall failed");
        this.push(E.value ?? { type: "null" });
        break;
      }
      case a.OP_IMPORT_MODULE: {
        const u = this.getConstantString(s, i[0]), o = this.state.modules.get(u);
        if (!o)
          throw new Error(`Module not found: ${u}`);
        this.push({ type: "module", value: o });
        break;
      }
      case a.OP_PRINT: {
        const u = this.pop(), o = this.toString(u);
        (p = this.onOutput) == null || p.call(this, o), console.log("[Sebian]", o);
        break;
      }
      case a.OP_HALT: {
        this.state.halted = !0;
        break;
      }
      case a.OP_BREAKPOINT: {
        this.state.paused = !0;
        break;
      }
      case a.OP_NOP:
        break;
      default:
        throw new Error(`Unknown opcode: 0x${r.toString(16)}`);
    }
  }
  push(e) {
    this.state.stack.push(e);
  }
  pop() {
    if (this.state.stack.length === 0)
      throw new Error("Stack underflow");
    return this.state.stack.pop();
  }
  peek(e) {
    return this.state.stack[this.state.stack.length - 1 - e];
  }
  getConstantString(e, t) {
    const s = e.constants[t];
    if (s.type !== "string")
      throw new Error("Expected string constant");
    return s.value;
  }
  assertNumbers(e, t, s) {
    if (e.type !== "number" || t.type !== "number")
      throw new Error(`Cannot perform '${s}' on ${e.type} and ${t.type}`);
  }
  isEqual(e, t) {
    return e.type !== t.type ? !1 : e.type === "null" ? !0 : e.type === "boolean" || e.type === "number" || e.type === "string" ? e.value === t.value : e === t;
  }
  isTruthy(e) {
    return e.type === "null" ? !1 : e.type === "boolean" ? e.value : e.type === "number" ? e.value !== 0 : e.type === "string" ? e.value.length > 0 : !0;
  }
  toString(e) {
    switch (e.type) {
      case "null":
        return "null";
      case "boolean":
        return e.value ? "true" : "false";
      case "number":
        return String(e.value);
      case "string":
        return e.value;
      case "array":
        return "[" + e.value.map((t) => this.toString(t)).join(", ") + "]";
      case "object":
        return "{" + Array.from(e.value.entries()).map(([s, r]) => `${s}: ${this.toString(r)}`).join(", ") + "}";
      case "function":
        return `<fn ${e.value.name}>`;
      case "closure":
        return `<closure ${e.value.function.name}>`;
      case "native":
        return "<native fn>";
      case "ui_node":
        return `<ui:${e.value.type} id="${e.value.id}">`;
      case "module":
        return `<module ${e.value.name}>`;
    }
  }
  callValue(e, t) {
    if (e.type === "closure")
      this.callClosure(e.value, t);
    else if (e.type === "native") {
      const s = [];
      for (let i = 0; i < t; i++)
        s.unshift(this.pop());
      this.pop();
      const r = e.value(s, this);
      this.push(r);
    } else
      throw new Error(`Cannot call ${e.type}`);
  }
  callClosure(e, t) {
    var r;
    if (t !== e.function.arity)
      throw new Error(`Expected ${e.function.arity} arguments but got ${t}`);
    const s = {
      closure: e,
      ip: 0,
      stackBase: this.state.stack.length - t - 1,
      returnAddress: ((r = this.state.frames[this.state.frames.length - 1]) == null ? void 0 : r.ip) ?? 0
    };
    this.state.frames.push(s);
  }
  captureUpvalue(e) {
    return {
      location: e,
      closed: null,
      isLocal: !0
    };
  }
  closeUpvalues(e) {
    for (const t of this.state.frames)
      for (const s of t.closure.upvalues)
        s.isLocal && s.location >= e && s.closed === null && (s.closed = this.state.stack[s.location], s.isLocal = !1);
  }
  cloneUINode(e) {
    const t = {
      id: this.generateUID(),
      type: e.type,
      props: new Map(e.props),
      children: [],
      eventHandlers: new Map(e.eventHandlers),
      parent: null
    };
    for (const s of e.children) {
      const r = this.cloneUINode(s);
      r.parent = t, t.children.push(r);
    }
    return t;
  }
  generateUID() {
    return "seb_" + Math.random().toString(36).substr(2, 9);
  }
  checkBreakpoint(e, t) {
    if (!this.debug.stepping && this.debug.breakpoints.length === 0)
      return !1;
    if (this.debug.stepping)
      return !0;
    const s = e.closure.function.name;
    return this.debug.breakpoints.some(
      (r) => r.enabled && r.line === t && (r.file === s || r.file === "*")
    );
  }
  processEventQueue() {
    for (; this.eventQueue.length > 0; ) {
      const e = this.eventQueue.shift();
      this.state.halted = !1, this.push({ type: "closure", value: e.handler });
      for (const t of e.args)
        this.push(t);
      this.callClosure(e.handler, e.args.length), this.execute();
    }
  }
  // Garbage collector
  collectGarbage() {
    for (const e of this.state.heap)
      e.marked = !1;
    for (const e of this.state.stack)
      this.markValue(e);
    for (const e of this.state.globals.values())
      this.markValue(e);
    this.state.heap = this.state.heap.filter((e) => e.marked);
  }
  markValue(e) {
    if (e.type === "array")
      for (const t of e.value)
        this.markValue(t);
    else if (e.type === "object")
      for (const t of e.value.values())
        this.markValue(t);
  }
  // Public API
  setOutputHandler(e) {
    this.onOutput = e;
  }
  setUIUpdateHandler(e) {
    this.onUIUpdate = e;
  }
  setStateChangeHandler(e) {
    this.onStateChange = e;
  }
  setBreakpointHandler(e) {
    this.onBreakpoint = e;
  }
  getState() {
    return { ...this.state };
  }
  renderUI(e) {
    var t;
    this.state.uiRoot = e, (t = this.onUIUpdate) == null || t.call(this, e);
  }
  pause() {
    this.state.paused = !0;
  }
  resume() {
    this.state.paused && (this.state.paused = !1, this.execute());
  }
  step() {
    this.state.paused && (this.debug.stepping = !0, this.state.paused = !1, this.execute(), this.debug.stepping = !1);
  }
  reset() {
    this.state = this.createInitialState(), this.loadStandardLibrary();
  }
  addBreakpoint(e, t) {
    this.debug.breakpoints.push({ file: e, line: t, enabled: !0 });
  }
  removeBreakpoint(e, t) {
    this.debug.breakpoints = this.debug.breakpoints.filter(
      (s) => !(s.file === e && s.line === t)
    );
  }
  getBreakpoints() {
    return [...this.debug.breakpoints];
  }
  dispatchUIEvent(e, t, s) {
    const r = this.findUINode(this.state.uiRoot, e);
    if (r && r.eventHandlers.has(t)) {
      const i = r.eventHandlers.get(t);
      this.eventQueue.push({ handler: i, args: i.function.arity === 0 ? [] : [s] }), this.state.paused || this.processEventQueue();
    }
  }
  findUINode(e, t) {
    if (!e) return null;
    if (e.id === t) return e;
    for (const s of e.children) {
      const r = this.findUINode(s, t);
      if (r) return r;
    }
    return null;
  }
  // Allocate on heap
  allocate(e) {
    const t = this.heapIdCounter++;
    if (this.state.heap.push({ id: t, value: e, marked: !1, refCount: 1 }), this.state.heap.length > this.sandbox.maxHeapSize && (this.collectGarbage(), this.state.heap.length > this.sandbox.maxHeapSize))
      throw new Error("Heap overflow");
    return t;
  }
}
var l = /* @__PURE__ */ ((n) => (n.NUMBER = "NUMBER", n.STRING = "STRING", n.IDENTIFIER = "IDENTIFIER", n.IMPORT = "IMPORT", n.FROM = "FROM", n.CREATE = "CREATE", n.REPEAT = "REPEAT", n.LOCAL = "LOCAL", n.FUNCTION = "FUNCTION", n.IF = "IF", n.ELSE = "ELSE", n.WHILE = "WHILE", n.FOR = "FOR", n.RETURN = "RETURN", n.TRUE = "TRUE", n.FALSE = "FALSE", n.NULL = "NULL", n.AND = "AND", n.OR = "OR", n.NOT = "NOT", n.DO = "DO", n.PLUS = "PLUS", n.MINUS = "MINUS", n.STAR = "STAR", n.SLASH = "SLASH", n.PERCENT = "PERCENT", n.CARET = "CARET", n.EQUAL = "EQUAL", n.EQUAL_EQUAL = "EQUAL_EQUAL", n.BANG = "BANG", n.BANG_EQUAL = "BANG_EQUAL", n.LESS = "LESS", n.LESS_EQUAL = "LESS_EQUAL", n.GREATER = "GREATER", n.GREATER_EQUAL = "GREATER_EQUAL", n.LEFT_PAREN = "LEFT_PAREN", n.RIGHT_PAREN = "RIGHT_PAREN", n.LEFT_BRACKET = "LEFT_BRACKET", n.RIGHT_BRACKET = "RIGHT_BRACKET", n.LEFT_BRACE = "LEFT_BRACE", n.RIGHT_BRACE = "RIGHT_BRACE", n.COMMA = "COMMA", n.DOT = "DOT", n.COLON = "COLON", n.SEMICOLON = "SEMICOLON", n.NEWLINE = "NEWLINE", n.EOF = "EOF", n.ERROR = "ERROR", n))(l || {});
const te = {
  Import: "IMPORT",
  import: "IMPORT",
  from: "FROM",
  From: "FROM",
  Create: "CREATE",
  create: "CREATE",
  Repeat: "REPEAT",
  repeat: "REPEAT",
  local: "LOCAL",
  Local: "LOCAL",
  function: "FUNCTION",
  Function: "FUNCTION",
  if: "IF",
  If: "IF",
  else: "ELSE",
  Else: "ELSE",
  while: "WHILE",
  While: "WHILE",
  for: "FOR",
  For: "FOR",
  return: "RETURN",
  Return: "RETURN",
  true: "TRUE",
  True: "TRUE",
  false: "FALSE",
  False: "FALSE",
  null: "NULL",
  Null: "NULL",
  and: "AND",
  And: "AND",
  or: "OR",
  Or: "OR",
  not: "NOT",
  Not: "NOT",
  do: "DO",
  Do: "DO"
  /* DO */
};
class ne {
  constructor(e) {
    f(this, "source");
    f(this, "tokens", []);
    f(this, "start", 0);
    f(this, "current", 0);
    f(this, "line", 1);
    f(this, "column", 1);
    f(this, "lineStart", 0);
    this.source = e;
  }
  tokenize() {
    for (; !this.isAtEnd(); )
      this.start = this.current, this.scanToken();
    return this.tokens.push({
      type: "EOF",
      lexeme: "",
      literal: null,
      line: this.line,
      column: this.column,
      length: 0
    }), this.tokens;
  }
  scanToken() {
    const e = this.advance();
    switch (e) {
      case "(":
        this.addToken(
          "LEFT_PAREN"
          /* LEFT_PAREN */
        );
        break;
      case ")":
        this.addToken(
          "RIGHT_PAREN"
          /* RIGHT_PAREN */
        );
        break;
      case "[":
        this.addToken(
          "LEFT_BRACKET"
          /* LEFT_BRACKET */
        );
        break;
      case "]":
        this.addToken(
          "RIGHT_BRACKET"
          /* RIGHT_BRACKET */
        );
        break;
      case "{":
        this.addToken(
          "LEFT_BRACE"
          /* LEFT_BRACE */
        );
        break;
      case "}":
        this.addToken(
          "RIGHT_BRACE"
          /* RIGHT_BRACE */
        );
        break;
      case ",":
        this.addToken(
          "COMMA"
          /* COMMA */
        );
        break;
      case ".":
        this.addToken(
          "DOT"
          /* DOT */
        );
        break;
      case ":":
        this.addToken(
          "COLON"
          /* COLON */
        );
        break;
      case ";":
        this.addToken(
          "SEMICOLON"
          /* SEMICOLON */
        );
        break;
      case "+":
        this.addToken(
          "PLUS"
          /* PLUS */
        );
        break;
      case "-":
        this.addToken(
          "MINUS"
          /* MINUS */
        );
        break;
      case "*":
        this.addToken(
          "STAR"
          /* STAR */
        );
        break;
      case "%":
        this.addToken(
          "PERCENT"
          /* PERCENT */
        );
        break;
      case "^":
        this.addToken(
          "CARET"
          /* CARET */
        );
        break;
      case "=":
        this.addToken(
          this.match("=") ? "EQUAL_EQUAL" : "EQUAL"
          /* EQUAL */
        );
        break;
      case "!":
        this.addToken(
          this.match("=") ? "BANG_EQUAL" : "BANG"
          /* BANG */
        );
        break;
      case "<":
        this.addToken(
          this.match("=") ? "LESS_EQUAL" : "LESS"
          /* LESS */
        );
        break;
      case ">":
        this.addToken(
          this.match("=") ? "GREATER_EQUAL" : "GREATER"
          /* GREATER */
        );
        break;
      case "/":
        if (this.match("/"))
          for (; this.peek() !== `
` && !this.isAtEnd(); )
            this.advance();
        else this.match("*") ? this.multiLineComment() : this.addToken(
          "SLASH"
          /* SLASH */
        );
        break;
      case "#":
        for (; this.peek() !== `
` && !this.isAtEnd(); )
          this.advance();
        break;
      case `
`:
        this.addToken(
          "NEWLINE"
          /* NEWLINE */
        ), this.line++, this.lineStart = this.current;
        break;
      case " ":
      case "\r":
      case "	":
        break;
      case '"':
        this.string('"');
        break;
      case "'":
        this.string("'");
        break;
      default:
        this.isDigit(e) ? this.number() : this.isAlpha(e) ? this.identifier() : this.addErrorToken(`Unexpected character: ${e}`);
    }
  }
  multiLineComment() {
    let e = 1;
    for (; e > 0 && !this.isAtEnd(); )
      this.peek() === "/" && this.peekNext() === "*" ? (this.advance(), this.advance(), e++) : this.peek() === "*" && this.peekNext() === "/" ? (this.advance(), this.advance(), e--) : (this.peek() === `
` && (this.line++, this.lineStart = this.current + 1), this.advance());
    e > 0 && this.addErrorToken("Unterminated multi-line comment");
  }
  string(e) {
    const t = this.line, s = this.column;
    for (; this.peek() !== e && !this.isAtEnd(); )
      this.peek() === `
` && (this.line++, this.lineStart = this.current + 1), this.peek() === "\\" && !this.isAtEnd() && this.advance(), this.advance();
    if (this.isAtEnd()) {
      this.addErrorToken("Unterminated string");
      return;
    }
    this.advance();
    const r = this.source.substring(this.start + 1, this.current - 1), i = this.unescapeString(r);
    this.tokens.push({
      type: "STRING",
      lexeme: this.source.substring(this.start, this.current),
      literal: i,
      line: t,
      column: s,
      length: this.current - this.start
    });
  }
  unescapeString(e) {
    return e.replace(/\\n/g, `
`).replace(/\\t/g, "	").replace(/\\r/g, "\r").replace(/\\"/g, '"').replace(/\\'/g, "'").replace(/\\\\/g, "\\");
  }
  number() {
    for (; this.isDigit(this.peek()); )
      this.advance();
    if (this.peek() === "." && this.isDigit(this.peekNext()))
      for (this.advance(); this.isDigit(this.peek()); )
        this.advance();
    if (this.peek() === "e" || this.peek() === "E")
      for (this.advance(), (this.peek() === "+" || this.peek() === "-") && this.advance(); this.isDigit(this.peek()); )
        this.advance();
    const e = parseFloat(this.source.substring(this.start, this.current));
    this.tokens.push({
      type: "NUMBER",
      lexeme: this.source.substring(this.start, this.current),
      literal: e,
      line: this.line,
      column: this.start - this.lineStart + 1,
      length: this.current - this.start
    });
  }
  identifier() {
    for (; this.isAlphaNumeric(this.peek()); )
      this.advance();
    const e = this.source.substring(this.start, this.current), t = te[e] ?? "IDENTIFIER";
    let s = null;
    t === "TRUE" ? s = !0 : t === "FALSE" ? s = !1 : t === "NULL" && (s = null), this.tokens.push({
      type: t,
      lexeme: e,
      literal: s,
      line: this.line,
      column: this.start - this.lineStart + 1,
      length: this.current - this.start
    });
  }
  isAtEnd() {
    return this.current >= this.source.length;
  }
  advance() {
    return this.source[this.current++];
  }
  peek() {
    return this.isAtEnd() ? "\0" : this.source[this.current];
  }
  peekNext() {
    return this.current + 1 >= this.source.length ? "\0" : this.source[this.current + 1];
  }
  match(e) {
    return this.isAtEnd() || this.source[this.current] !== e ? !1 : (this.current++, !0);
  }
  isDigit(e) {
    return e >= "0" && e <= "9";
  }
  isAlpha(e) {
    return e >= "a" && e <= "z" || e >= "A" && e <= "Z" || e === "_";
  }
  isAlphaNumeric(e) {
    return this.isAlpha(e) || this.isDigit(e);
  }
  addToken(e) {
    this.tokens.push({
      type: e,
      lexeme: this.source.substring(this.start, this.current),
      literal: null,
      line: this.line,
      column: this.start - this.lineStart + 1,
      length: this.current - this.start
    });
  }
  addErrorToken(e) {
    this.tokens.push({
      type: "ERROR",
      lexeme: e,
      literal: null,
      line: this.line,
      column: this.start - this.lineStart + 1,
      length: this.current - this.start
    });
  }
}
class se {
  constructor(e) {
    f(this, "tokens", []);
    f(this, "current", 0);
    f(this, "errors", []);
    f(this, "source");
    this.source = e;
    const t = new ne(e);
    this.tokens = t.tokenize();
  }
  parse() {
    const e = [];
    for (this.skipNewlines(); !this.isAtEnd(); ) {
      try {
        const t = this.parseStatement();
        t && e.push(t);
      } catch {
        this.synchronize();
      }
      this.skipNewlines();
    }
    return this.errors.length > 0 ? { ast: null, errors: this.errors } : {
      ast: { type: "Program", statements: e },
      errors: this.errors
    };
  }
  parseStatement() {
    return this.skipNewlines(), this.check(l.IMPORT) ? this.parseImportStatement() : this.check(l.FROM) ? this.parseFromStatement() : this.check(l.CREATE) ? this.parseCreateStatement() : this.check(l.REPEAT) ? this.parseRepeatStatement() : this.check(l.FUNCTION) ? this.parseFunctionDeclaration() : this.check(l.LOCAL) ? this.parseLocalDeclaration() : this.check(l.IF) ? this.parseIfStatement() : this.check(l.WHILE) ? this.parseWhileStatement() : this.check(l.FOR) ? this.parseForStatement() : this.check(l.RETURN) ? this.parseReturnStatement() : this.parseExpressionStatement();
  }
  parseImportStatement() {
    const e = this.advance(), t = this.consume(l.IDENTIFIER, "Expected import name").lexeme;
    this.consume(l.FROM, "Expected 'from' after import name");
    const s = this.consume(l.IDENTIFIER, "Expected module name").lexeme;
    return this.consumeNewlineOrEnd(), {
      type: "ImportStatement",
      name: t,
      from: s,
      token: e
    };
  }
  parseFromStatement() {
    const e = this.advance();
    let t = this.consume(l.IDENTIFIER, "Expected module name").lexeme;
    for (; this.match(l.DOT); )
      t += "." + this.consume(l.IDENTIFIER, "Expected identifier after dot").lexeme;
    this.consume(l.IMPORT, "Expected 'import' after module name");
    const s = [];
    do
      s.push(this.consume(l.IDENTIFIER, "Expected import name").lexeme);
    while (this.match(l.COMMA));
    return this.consumeNewlineOrEnd(), {
      type: "FromImportStatement",
      module: t,
      imports: s,
      token: e
    };
  }
  parseCreateStatement() {
    const e = this.advance(), t = this.consume(l.IDENTIFIER, "Expected element type").lexeme;
    let s;
    this.check(l.IDENTIFIER) && (s = this.advance().lexeme), this.skipNewlines(), this.consume(l.LEFT_BRACKET, "Expected '[' after create statement"), this.skipNewlines();
    const r = [], i = [];
    for (; !this.check(l.RIGHT_BRACKET) && !this.isAtEnd(); ) {
      if (this.skipNewlines(), this.check(l.IMPORT)) {
        const c = this.parseImportStatement();
        i.push(c);
      } else if (this.check(l.IDENTIFIER)) {
        const c = this.advance().lexeme;
        if (this.match(l.EQUAL)) {
          const p = this.parseExpression();
          r.push({
            type: "PropertyAssignment",
            name: c,
            value: p,
            token: this.previous()
          });
        } else if (this.match(l.DOT)) {
          const p = this.check(l.FUNCTION) ? this.advance().lexeme : this.consume(l.IDENTIFIER, "Expected property name").lexeme;
          this.consume(l.EQUAL, "Expected '=' after property");
          const u = this.parseExpression();
          r.push({
            type: "PropertyAssignment",
            name: `${c}.${p}`,
            value: u,
            token: this.previous()
          });
        }
      }
      this.skipNewlines();
    }
    return this.consume(l.RIGHT_BRACKET, "Expected ']' after create block"), {
      type: "CreateStatement",
      elementType: t,
      name: s,
      properties: r,
      imports: i,
      token: e
    };
  }
  parseRepeatStatement() {
    const e = this.advance();
    let t = null;
    this.check(l.LOCAL) && (this.advance(), t = "local");
    let s = "";
    for (; !this.check(l.LEFT_BRACKET) && !this.check(l.NEWLINE) && !this.isAtEnd(); )
      s += this.advance().lexeme + " ";
    s = s.trim(), this.skipNewlines(), this.consume(l.LEFT_BRACKET, "Expected '[' after repeat statement"), this.skipNewlines();
    const r = [];
    for (; !this.check(l.RIGHT_BRACKET) && !this.isAtEnd(); ) {
      if (this.skipNewlines(), this.check(l.IDENTIFIER)) {
        const i = this.advance().lexeme;
        if (this.match(l.EQUAL)) {
          const c = this.parseExpression();
          r.push({
            type: "PropertyAssignment",
            name: i,
            value: c,
            token: this.previous()
          });
        } else if (this.match(l.DOT)) {
          const c = this.check(l.FUNCTION) ? this.advance().lexeme : this.consume(l.IDENTIFIER, "Expected property name").lexeme;
          this.consume(l.EQUAL, "Expected '=' after property");
          const p = this.parseExpression();
          r.push({
            type: "PropertyAssignment",
            name: `${i}.${c}`,
            value: p,
            token: this.previous()
          });
        }
      }
      this.skipNewlines();
    }
    return this.consume(l.RIGHT_BRACKET, "Expected ']' after repeat block"), {
      type: "RepeatStatement",
      modifier: t,
      description: s,
      properties: r,
      token: e
    };
  }
  parseFunctionDeclaration() {
    const e = this.advance(), t = this.consume(l.IDENTIFIER, "Expected function name").lexeme;
    this.consume(l.LEFT_PAREN, "Expected '(' after function name");
    const s = [];
    if (!this.check(l.RIGHT_PAREN))
      do
        s.push(this.consume(l.IDENTIFIER, "Expected parameter name").lexeme);
      while (this.match(l.COMMA));
    this.consume(l.RIGHT_PAREN, "Expected ')' after parameters"), this.skipNewlines();
    const r = this.parseBlock();
    return {
      type: "FunctionDeclaration",
      name: t,
      parameters: s,
      body: r,
      token: e
    };
  }
  parseLocalDeclaration() {
    const e = this.advance(), t = this.consume(l.IDENTIFIER, "Expected variable name").lexeme;
    let s = null;
    return this.match(l.EQUAL) && (s = this.parseExpression()), this.consumeNewlineOrEnd(), {
      type: "VariableDeclaration",
      name: t,
      initializer: s,
      isLocal: !0,
      token: e
    };
  }
  parseIfStatement() {
    const e = this.advance(), t = this.parseExpression();
    this.skipNewlines();
    const s = this.parseBlock();
    let r = null;
    return this.skipNewlines(), this.match(l.ELSE) && (this.skipNewlines(), this.check(l.IF) ? r = [this.parseIfStatement()] : r = this.parseBlock()), {
      type: "IfStatement",
      condition: t,
      thenBranch: s,
      elseBranch: r,
      token: e
    };
  }
  parseWhileStatement() {
    const e = this.advance(), t = this.parseExpression();
    this.skipNewlines();
    const s = this.parseBlock();
    return {
      type: "WhileStatement",
      condition: t,
      body: s,
      token: e
    };
  }
  parseForStatement() {
    const e = this.advance(), t = this.consume(l.IDENTIFIER, "Expected variable name").lexeme, s = this.consume(l.IDENTIFIER, "Expected 'in' after variable");
    s.lexeme !== "in" && this.error(s, "Expected 'in' keyword");
    const r = this.parseExpression();
    this.skipNewlines();
    const i = this.parseBlock();
    return {
      type: "ForStatement",
      variable: t,
      iterable: r,
      body: i,
      token: e
    };
  }
  parseReturnStatement() {
    const e = this.advance();
    let t = null;
    return !this.check(l.NEWLINE) && !this.check(l.RIGHT_BRACE) && !this.isAtEnd() && (t = this.parseExpression()), this.consumeNewlineOrEnd(), {
      type: "ReturnStatement",
      value: t,
      token: e
    };
  }
  parseBlock() {
    if (this.check(l.LEFT_BRACE)) {
      this.advance(), this.skipNewlines();
      const e = [];
      for (; !this.check(l.RIGHT_BRACE) && !this.isAtEnd(); ) {
        const t = this.parseStatement();
        t && e.push(t), this.skipNewlines();
      }
      return this.consume(l.RIGHT_BRACE, "Expected '}' after block"), e;
    } else if (this.check(l.LEFT_BRACKET)) {
      this.advance(), this.skipNewlines();
      const e = [];
      for (; !this.check(l.RIGHT_BRACKET) && !this.isAtEnd(); ) {
        const t = this.parseStatement();
        t && e.push(t), this.skipNewlines();
      }
      return this.consume(l.RIGHT_BRACKET, "Expected ']' after block"), e;
    } else {
      const e = this.parseStatement();
      return e ? [e] : [];
    }
  }
  parseExpressionStatement() {
    const e = this.parseExpression();
    if (this.match(l.EQUAL)) {
      const t = this.parseExpression();
      return this.consumeNewlineOrEnd(), {
        type: "AssignmentStatement",
        target: e,
        value: t,
        token: this.previous()
      };
    }
    return this.consumeNewlineOrEnd(), {
      type: "ExpressionStatement",
      expression: e
    };
  }
  parseExpression() {
    return this.parseOr();
  }
  parseOr() {
    let e = this.parseAnd();
    for (; this.match(l.OR); ) {
      const t = this.previous(), s = this.parseAnd();
      e = {
        type: "BinaryExpression",
        operator: "or",
        left: e,
        right: s,
        token: t
      };
    }
    return e;
  }
  parseAnd() {
    let e = this.parseEquality();
    for (; this.match(l.AND); ) {
      const t = this.previous(), s = this.parseEquality();
      e = {
        type: "BinaryExpression",
        operator: "and",
        left: e,
        right: s,
        token: t
      };
    }
    return e;
  }
  parseEquality() {
    let e = this.parseComparison();
    for (; this.match(l.EQUAL_EQUAL, l.BANG_EQUAL); ) {
      const t = this.previous(), s = t.type === l.EQUAL_EQUAL ? "==" : "!=", r = this.parseComparison();
      e = {
        type: "BinaryExpression",
        operator: s,
        left: e,
        right: r,
        token: t
      };
    }
    return e;
  }
  parseComparison() {
    let e = this.parseTerm();
    for (; this.match(l.LESS, l.LESS_EQUAL, l.GREATER, l.GREATER_EQUAL); ) {
      const t = this.previous(), r = {
        [l.LESS]: "<",
        [l.LESS_EQUAL]: "<=",
        [l.GREATER]: ">",
        [l.GREATER_EQUAL]: ">="
      }[t.type] || "<", i = this.parseTerm();
      e = {
        type: "BinaryExpression",
        operator: r,
        left: e,
        right: i,
        token: t
      };
    }
    return e;
  }
  parseTerm() {
    let e = this.parseFactor();
    for (; this.match(l.PLUS, l.MINUS); ) {
      const t = this.previous(), s = t.type === l.PLUS ? "+" : "-", r = this.parseFactor();
      e = {
        type: "BinaryExpression",
        operator: s,
        left: e,
        right: r,
        token: t
      };
    }
    return e;
  }
  parseFactor() {
    let e = this.parseUnary();
    for (; this.match(l.STAR, l.SLASH, l.PERCENT, l.CARET); ) {
      const t = this.previous(), r = {
        [l.STAR]: "*",
        [l.SLASH]: "/",
        [l.PERCENT]: "%",
        [l.CARET]: "^"
      }[t.type] || "*", i = this.parseUnary();
      e = {
        type: "BinaryExpression",
        operator: r,
        left: e,
        right: i,
        token: t
      };
    }
    return e;
  }
  parseUnary() {
    if (this.match(l.MINUS, l.BANG, l.NOT)) {
      const e = this.previous(), t = e.type === l.MINUS ? "-" : "not", s = this.parseUnary();
      return {
        type: "UnaryExpression",
        operator: t,
        operand: s,
        token: e
      };
    }
    return this.parseCall();
  }
  parseCall() {
    let e = this.parsePrimary();
    for (; ; )
      if (this.match(l.LEFT_PAREN)) {
        const t = [];
        if (!this.check(l.RIGHT_PAREN))
          do
            t.push(this.parseExpression());
          while (this.match(l.COMMA));
        const s = this.consume(l.RIGHT_PAREN, "Expected ')' after arguments");
        e = {
          type: "CallExpression",
          callee: e,
          arguments: t,
          token: s
        };
      } else if (this.match(l.DOT)) {
        const t = this.consume(l.IDENTIFIER, "Expected property name after dot").lexeme;
        e = {
          type: "MemberExpression",
          object: e,
          property: t,
          token: this.previous()
        };
      } else if (this.match(l.LEFT_BRACKET)) {
        const t = this.parseExpression(), s = this.consume(l.RIGHT_BRACKET, "Expected ']' after index");
        e = {
          type: "IndexExpression",
          object: e,
          index: t,
          token: s
        };
      } else
        break;
    return e;
  }
  parsePrimary() {
    if (this.match(l.NUMBER))
      return {
        type: "LiteralExpression",
        value: this.previous().literal,
        literalType: "number",
        token: this.previous()
      };
    if (this.match(l.STRING))
      return {
        type: "LiteralExpression",
        value: this.previous().literal,
        literalType: "string",
        token: this.previous()
      };
    if (this.match(l.TRUE))
      return {
        type: "LiteralExpression",
        value: !0,
        literalType: "boolean",
        token: this.previous()
      };
    if (this.match(l.FALSE))
      return {
        type: "LiteralExpression",
        value: !1,
        literalType: "boolean",
        token: this.previous()
      };
    if (this.match(l.NULL))
      return {
        type: "LiteralExpression",
        value: null,
        literalType: "null",
        token: this.previous()
      };
    if (this.match(l.LEFT_BRACKET)) {
      const e = [];
      if (!this.check(l.RIGHT_BRACKET))
        do
          this.skipNewlines(), e.push(this.parseExpression()), this.skipNewlines();
        while (this.match(l.COMMA));
      const t = this.consume(l.RIGHT_BRACKET, "Expected ']' after array elements");
      return {
        type: "ArrayExpression",
        elements: e,
        token: t
      };
    }
    if (this.match(l.LEFT_BRACE)) {
      const e = [];
      if (!this.check(l.RIGHT_BRACE))
        do {
          this.skipNewlines();
          const s = this.consume(l.IDENTIFIER, "Expected property name").lexeme;
          this.consume(l.COLON, "Expected ':' after property name");
          const r = this.parseExpression();
          e.push({ key: s, value: r }), this.skipNewlines();
        } while (this.match(l.COMMA));
      const t = this.consume(l.RIGHT_BRACE, "Expected '}' after object properties");
      return {
        type: "ObjectExpression",
        properties: e,
        token: t
      };
    }
    if (this.match(l.LEFT_PAREN)) {
      const e = this.parseExpression();
      return this.consume(l.RIGHT_PAREN, "Expected ')' after expression"), {
        type: "GroupExpression",
        expression: e
      };
    }
    if (this.match(l.FUNCTION)) {
      this.consume(l.LEFT_PAREN, "Expected '(' after 'function'");
      const e = [];
      if (!this.check(l.RIGHT_PAREN))
        do
          e.push(this.consume(l.IDENTIFIER, "Expected parameter name").lexeme);
        while (this.match(l.COMMA));
      this.consume(l.RIGHT_PAREN, "Expected ')' after parameters"), this.skipNewlines();
      const t = this.parseBlock();
      return {
        type: "FunctionExpression",
        parameters: e,
        body: t,
        token: this.previous()
      };
    }
    return this.match(l.IDENTIFIER) ? {
      type: "IdentifierExpression",
      name: this.previous().lexeme,
      token: this.previous()
    } : (this.error(this.peek(), "Expected expression"), {
      type: "LiteralExpression",
      value: null,
      literalType: "null",
      token: this.peek()
    });
  }
  // Helper methods
  match(...e) {
    for (const t of e)
      if (this.check(t))
        return this.advance(), !0;
    return !1;
  }
  check(e) {
    return this.isAtEnd() ? !1 : this.peek().type === e;
  }
  advance() {
    return this.isAtEnd() || this.current++, this.previous();
  }
  peek() {
    return this.tokens[this.current];
  }
  previous() {
    return this.tokens[this.current - 1];
  }
  isAtEnd() {
    return this.peek().type === l.EOF;
  }
  consume(e, t) {
    return this.check(e) ? this.advance() : (this.error(this.peek(), t), this.peek());
  }
  consumeNewlineOrEnd() {
    this.check(l.NEWLINE) ? this.advance() : this.check(l.SEMICOLON) && this.advance();
  }
  skipNewlines() {
    for (; this.check(l.NEWLINE); )
      this.advance();
  }
  error(e, t) {
    const s = e.line, r = e.column, c = this.source.split(`
`)[s - 1] || "";
    this.errors.push({
      message: t,
      line: s,
      column: r,
      length: e.length || 1,
      source: c,
      suggestion: this.getSuggestion(e, t)
    });
  }
  getSuggestion(e, t) {
    if (t.includes("Expected '['"))
      return "Create and Repeat statements need a '[' block";
    if (t.includes("Expected 'from'"))
      return "Import syntax: Import X from Y";
  }
  synchronize() {
    for (this.advance(); !this.isAtEnd(); ) {
      if (this.previous().type === l.NEWLINE || this.previous().type === l.SEMICOLON) return;
      switch (this.peek().type) {
        case l.IMPORT:
        case l.FROM:
        case l.CREATE:
        case l.REPEAT:
        case l.FUNCTION:
        case l.LOCAL:
        case l.IF:
        case l.WHILE:
        case l.FOR:
        case l.RETURN:
          return;
      }
      this.advance();
    }
  }
}
class re {
  constructor() {
    f(this, "currentScope");
    f(this, "errors", []);
    f(this, "warnings", []);
    f(this, "loopStarts", []);
    f(this, "loopExits", []);
    this.currentScope = this.createScope("<main>");
  }
  compile(e) {
    try {
      for (const t of e.statements)
        this.compileStatement(t);
      return this.emit(a.OP_HALT, [], 0, 0), {
        success: this.errors.length === 0,
        chunk: this.currentScope.function.chunk,
        errors: this.errors,
        warnings: this.warnings
      };
    } catch (t) {
      const s = t instanceof Error ? t.message : "Unknown compilation error";
      return this.errors.push({
        message: s,
        line: 1,
        column: 1,
        length: 1,
        source: ""
      }), {
        success: !1,
        errors: this.errors,
        warnings: this.warnings
      };
    }
  }
  createScope(e) {
    return {
      locals: [],
      upvalues: [],
      scopeDepth: 0,
      function: {
        name: e,
        arity: 0,
        chunk: {
          code: [],
          constants: [],
          name: e,
          lines: []
        },
        upvalueCount: 0
      },
      enclosing: null
    };
  }
  chunk() {
    return this.currentScope.function.chunk;
  }
  emit(e, t, s, r) {
    const i = {
      opcode: e,
      operands: t,
      line: s,
      column: r
    };
    return this.chunk().code.push(i), this.chunk().code.length - 1;
  }
  addConstant(e) {
    const t = this.chunk().constants.findIndex(
      (s) => s.type === e.type && (s.type === "string" || s.type === "number" || s.type === "boolean" || s.type === "null") && s.value === e.value
    );
    return t !== -1 ? t : (this.chunk().constants.push(e), this.chunk().constants.length - 1);
  }
  emitConstant(e, t, s) {
    const r = this.addConstant(e);
    this.emit(a.OP_PUSH_CONST, [r], t, s);
  }
  compileStatement(e) {
    switch (e.type) {
      case "ImportStatement":
        this.compileImportStatement(e);
        break;
      case "FromImportStatement":
        this.compileFromImportStatement(e);
        break;
      case "CreateStatement":
        this.compileCreateStatement(e);
        break;
      case "RepeatStatement":
        this.compileRepeatStatement(e);
        break;
      case "FunctionDeclaration":
        this.compileFunctionDeclaration(e);
        break;
      case "VariableDeclaration":
        this.compileVariableDeclaration(e);
        break;
      case "AssignmentStatement":
        this.compileAssignment(e);
        break;
      case "ExpressionStatement":
        this.compileExpression(e.expression), this.emit(a.OP_POP, [], 0, 0);
        break;
      case "IfStatement":
        this.compileIfStatement(e);
        break;
      case "WhileStatement":
        this.compileWhileStatement(e);
        break;
      case "ForStatement":
        this.compileForStatement(e);
        break;
      case "ReturnStatement":
        this.compileReturnStatement(e);
        break;
      case "BlockStatement":
        this.beginScope();
        for (const t of e.statements)
          this.compileStatement(t);
        this.endScope();
        break;
    }
  }
  compileImportStatement(e) {
    const t = e.token.line, s = e.token.column, r = this.addConstant({ type: "string", value: e.from });
    this.emit(a.OP_IMPORT_MODULE, [r], t, s);
    const i = this.addConstant({ type: "string", value: e.name });
    this.emit(a.OP_GET_PROP, [i], t, s);
    const c = this.addConstant({ type: "string", value: e.name });
    this.emit(a.OP_STORE_GLOBAL, [c], t, s), this.emit(a.OP_POP, [], t, s);
  }
  compileFromImportStatement(e) {
    const t = e.token.line, s = e.token.column, r = this.addConstant({ type: "string", value: e.module });
    this.emit(a.OP_IMPORT_MODULE, [r], t, s);
    for (const i of e.imports) {
      this.emit(a.OP_DUP, [], t, s);
      const c = this.addConstant({ type: "string", value: i });
      this.emit(a.OP_GET_PROP, [c], t, s);
      const p = this.addConstant({ type: "string", value: i });
      this.emit(a.OP_STORE_GLOBAL, [p], t, s), this.emit(a.OP_POP, [], t, s);
    }
    this.emit(a.OP_POP, [], t, s);
  }
  compileCreateStatement(e) {
    const t = e.token.line, s = e.token.column, r = this.addConstant({ type: "string", value: e.elementType });
    this.emit(a.OP_UI_CREATE_NODE, [r], t, s);
    for (const i of e.imports)
      this.compileImportStatement(i);
    for (const i of e.properties) {
      if (this.emit(a.OP_DUP, [], i.token.line, i.token.column), this.compileExpression(i.value), i.name.includes(".")) {
        const c = i.name.split("."), p = c[0].startsWith("on") ? c[0].slice(2).toLowerCase() : c[0].toLowerCase(), u = this.addConstant({ type: "string", value: p });
        this.emit(a.OP_UI_BIND_EVENT, [u], i.token.line, i.token.column);
      } else {
        const c = this.addConstant({ type: "string", value: i.name });
        this.emit(a.OP_UI_SET_PROP, [c], i.token.line, i.token.column);
      }
      this.emit(a.OP_POP, [], i.token.line, i.token.column);
    }
    if (e.name) {
      const i = this.addConstant({ type: "string", value: e.name });
      this.emit(a.OP_STORE_GLOBAL, [i], t, s);
    }
    this.emit(a.OP_DUP, [], t, s), this.emit(a.OP_UI_RENDER, [], t, s);
  }
  compileRepeatStatement(e) {
    const t = e.token.line, s = e.token.column;
    this.emit(a.OP_UI_CLONE, [], t, s);
    for (const r of e.properties) {
      if (this.emit(a.OP_DUP, [], r.token.line, r.token.column), this.compileExpression(r.value), r.name.includes(".")) {
        const i = r.name.split("."), c = i[0].startsWith("on") ? i[0].slice(2).toLowerCase() : i[0].toLowerCase(), p = this.addConstant({ type: "string", value: c });
        this.emit(a.OP_UI_BIND_EVENT, [p], r.token.line, r.token.column);
      } else {
        const i = this.addConstant({ type: "string", value: r.name });
        this.emit(a.OP_UI_SET_PROP, [i], r.token.line, r.token.column);
      }
      this.emit(a.OP_POP, [], r.token.line, r.token.column);
    }
    this.emit(a.OP_DUP, [], t, s), this.emit(a.OP_UI_RENDER, [], t, s);
  }
  compileFunctionDeclaration(e) {
    const t = e.token.line, s = e.token.column, r = this.currentScope;
    this.currentScope = this.createScope(e.name), this.currentScope.enclosing = r, this.currentScope.function.arity = e.parameters.length, this.beginScope();
    for (const o of e.parameters)
      this.declareLocal(o), this.markInitialized();
    for (const o of e.body)
      this.compileStatement(o);
    this.emitConstant({ type: "null" }, t, s), this.emit(a.OP_RET, [], t, s);
    const i = this.currentScope.function;
    i.upvalueCount = this.currentScope.upvalues.length, this.currentScope = r;
    const c = this.addConstant({ type: "function", value: i }), p = [];
    for (const o of this.currentScope.upvalues)
      p.push(o.isLocal ? 1 : 0), p.push(o.index);
    this.emit(a.OP_MAKE_CLOSURE, [c, i.upvalueCount, ...p], t, s);
    const u = this.addConstant({ type: "string", value: e.name });
    this.emit(a.OP_STORE_GLOBAL, [u], t, s), this.emit(a.OP_POP, [], t, s);
  }
  compileVariableDeclaration(e) {
    const t = e.token.line, s = e.token.column;
    if (e.initializer ? this.compileExpression(e.initializer) : this.emitConstant({ type: "null" }, t, s), this.currentScope.scopeDepth > 0)
      this.declareLocal(e.name), this.markInitialized();
    else {
      const r = this.addConstant({ type: "string", value: e.name });
      this.emit(a.OP_STORE_GLOBAL, [r], t, s), this.emit(a.OP_POP, [], t, s);
    }
  }
  compileAssignment(e) {
    const t = e.token.line, s = e.token.column;
    this.compileExpression(e.value);
    const r = e.target;
    if (r.type === "IdentifierExpression") {
      const i = r.name, c = this.resolveLocal(i);
      if (c !== -1)
        this.emit(a.OP_STORE_LOCAL, [c], t, s);
      else {
        const p = this.resolveUpvalue(i);
        if (p !== -1)
          this.emit(a.OP_STORE_UPVALUE, [p], t, s);
        else {
          const u = this.addConstant({ type: "string", value: i });
          this.emit(a.OP_STORE_GLOBAL, [u], t, s);
        }
      }
      this.emit(a.OP_POP, [], t, s);
    } else if (r.type === "MemberExpression") {
      this.compileExpression(r.object), this.emit(a.OP_SWAP, [], t, s);
      const i = this.addConstant({ type: "string", value: r.property });
      this.emit(a.OP_SET_PROP, [i], t, s), this.emit(a.OP_POP, [], t, s);
    } else r.type === "IndexExpression" && (this.compileExpression(r.object), this.compileExpression(r.index), this.emit(a.OP_SET_INDEX, [], t, s), this.emit(a.OP_POP, [], t, s));
  }
  compileIfStatement(e) {
    const t = e.token.line, s = e.token.column;
    this.compileExpression(e.condition);
    const r = this.emit(a.OP_JMP_IF_FALSE, [0], t, s);
    this.beginScope();
    for (const i of e.thenBranch)
      this.compileStatement(i);
    if (this.endScope(), e.elseBranch) {
      const i = this.emit(a.OP_JMP, [0], t, s);
      this.patchJump(r), this.beginScope();
      for (const c of e.elseBranch)
        this.compileStatement(c);
      this.endScope(), this.patchJump(i);
    } else
      this.patchJump(r);
  }
  compileWhileStatement(e) {
    const t = e.token.line, s = e.token.column, r = this.chunk().code.length;
    this.loopStarts.push(r), this.loopExits.push([]), this.compileExpression(e.condition);
    const i = this.emit(a.OP_JMP_IF_FALSE, [0], t, s);
    this.beginScope();
    for (const u of e.body)
      this.compileStatement(u);
    this.endScope();
    const c = this.chunk().code.length - r + 1;
    this.emit(a.OP_LOOP, [c], t, s), this.patchJump(i);
    const p = this.loopExits.pop();
    for (const u of p)
      this.patchJump(u);
    this.loopStarts.pop();
  }
  compileForStatement(e) {
    const t = e.token.line, s = e.token.column;
    this.beginScope(), this.compileExpression(e.iterable), this.emitConstant({ type: "number", value: 0 }, t, s);
    const r = this.declareLocal("$index");
    this.markInitialized();
    const i = this.declareLocal("$iter");
    this.markInitialized();
    const c = this.chunk().code.length;
    this.emit(a.OP_LOAD_LOCAL, [r], t, s), this.emit(a.OP_LOAD_LOCAL, [i], t, s), this.emitConstant({ type: "number", value: 0 }, t, s), this.emit(a.OP_LT, [], t, s);
    const p = this.emit(a.OP_JMP_IF_FALSE, [0], t, s);
    this.emit(a.OP_LOAD_LOCAL, [i], t, s), this.emit(a.OP_LOAD_LOCAL, [r], t, s), this.emit(a.OP_GET_INDEX, [], t, s), this.declareLocal(e.variable), this.markInitialized();
    for (const o of e.body)
      this.compileStatement(o);
    this.emit(a.OP_LOAD_LOCAL, [r], t, s), this.emitConstant({ type: "number", value: 1 }, t, s), this.emit(a.OP_ADD, [], t, s), this.emit(a.OP_STORE_LOCAL, [r], t, s), this.emit(a.OP_POP, [], t, s);
    const u = this.chunk().code.length - c + 1;
    this.emit(a.OP_LOOP, [u], t, s), this.patchJump(p), this.endScope();
  }
  compileReturnStatement(e) {
    const t = e.token.line, s = e.token.column;
    e.value ? this.compileExpression(e.value) : this.emitConstant({ type: "null" }, t, s), this.emit(a.OP_RET, [], t, s);
  }
  compileExpression(e) {
    switch (e.type) {
      case "LiteralExpression":
        this.compileLiteral(e);
        break;
      case "IdentifierExpression":
        this.compileIdentifier(e);
        break;
      case "BinaryExpression":
        this.compileBinary(e);
        break;
      case "UnaryExpression":
        this.compileUnary(e);
        break;
      case "CallExpression":
        this.compileCall(e);
        break;
      case "MemberExpression":
        this.compileMember(e);
        break;
      case "IndexExpression":
        this.compileIndex(e);
        break;
      case "ArrayExpression":
        this.compileArray(e);
        break;
      case "ObjectExpression":
        this.compileObject(e);
        break;
      case "FunctionExpression":
        this.compileFunction(e);
        break;
      case "GroupExpression":
        this.compileExpression(e.expression);
        break;
    }
  }
  compileLiteral(e) {
    const t = e.token.line, s = e.token.column;
    switch (e.literalType) {
      case "number":
        this.emitConstant({ type: "number", value: e.value }, t, s);
        break;
      case "string":
        this.emitConstant({ type: "string", value: e.value }, t, s);
        break;
      case "boolean":
        this.emitConstant({ type: "boolean", value: e.value }, t, s);
        break;
      case "null":
        this.emitConstant({ type: "null" }, t, s);
        break;
    }
  }
  compileIdentifier(e) {
    const t = e.token.line, s = e.token.column, r = e.name, i = this.resolveLocal(r);
    if (i !== -1) {
      this.emit(a.OP_LOAD_LOCAL, [i], t, s);
      return;
    }
    const c = this.resolveUpvalue(r);
    if (c !== -1) {
      this.emit(a.OP_LOAD_UPVALUE, [c], t, s);
      return;
    }
    const p = this.addConstant({ type: "string", value: r });
    this.emit(a.OP_LOAD_GLOBAL, [p], t, s);
  }
  compileBinary(e) {
    const t = e.token.line, s = e.token.column;
    if (e.operator === "and") {
      this.compileExpression(e.left);
      const c = this.emit(a.OP_JMP_IF_FALSE, [0], t, s);
      this.emit(a.OP_POP, [], t, s), this.compileExpression(e.right), this.patchJump(c);
      return;
    }
    if (e.operator === "or") {
      this.compileExpression(e.left);
      const c = this.emit(a.OP_JMP_IF_TRUE, [0], t, s);
      this.emit(a.OP_POP, [], t, s), this.compileExpression(e.right), this.patchJump(c);
      return;
    }
    this.compileExpression(e.left), this.compileExpression(e.right);
    const i = {
      "+": a.OP_ADD,
      "-": a.OP_SUB,
      "*": a.OP_MUL,
      "/": a.OP_DIV,
      "%": a.OP_MOD,
      "^": a.OP_POW,
      "==": a.OP_EQ,
      "!=": a.OP_NEQ,
      "<": a.OP_LT,
      "<=": a.OP_LTE,
      ">": a.OP_GT,
      ">=": a.OP_GTE
    }[e.operator];
    i !== void 0 && this.emit(i, [], t, s);
  }
  compileUnary(e) {
    const t = e.token.line, s = e.token.column;
    this.compileExpression(e.operand), e.operator === "-" ? this.emit(a.OP_NEG, [], t, s) : (e.operator === "not" || e.operator === "!") && this.emit(a.OP_NOT, [], t, s);
  }
  compileCall(e) {
    const t = e.token.line, s = e.token.column;
    this.compileExpression(e.callee);
    for (const r of e.arguments)
      this.compileExpression(r);
    this.emit(a.OP_CALL, [e.arguments.length], t, s);
  }
  compileMember(e) {
    const t = e.token.line, s = e.token.column;
    this.compileExpression(e.object);
    const r = this.addConstant({ type: "string", value: e.property });
    this.emit(a.OP_GET_PROP, [r], t, s);
  }
  compileIndex(e) {
    const t = e.token.line, s = e.token.column;
    this.compileExpression(e.object), this.compileExpression(e.index), this.emit(a.OP_GET_INDEX, [], t, s);
  }
  compileArray(e) {
    const t = e.token.line, s = e.token.column;
    for (const r of e.elements)
      this.compileExpression(r);
    this.emit(a.OP_MAKE_ARRAY, [e.elements.length], t, s);
  }
  compileObject(e) {
    const t = e.token.line, s = e.token.column;
    for (const r of e.properties)
      this.emitConstant({ type: "string", value: r.key }, t, s), this.compileExpression(r.value);
    this.emit(a.OP_MAKE_OBJECT, [e.properties.length], t, s);
  }
  compileFunction(e) {
    const t = e.token.line, s = e.token.column, r = this.currentScope;
    this.currentScope = this.createScope("<anonymous>"), this.currentScope.enclosing = r, this.currentScope.function.arity = e.parameters.length, this.beginScope();
    for (const u of e.parameters)
      this.declareLocal(u), this.markInitialized();
    for (const u of e.body)
      this.compileStatement(u);
    this.emitConstant({ type: "null" }, t, s), this.emit(a.OP_RET, [], t, s);
    const i = this.currentScope.function;
    i.upvalueCount = this.currentScope.upvalues.length, this.currentScope = r;
    const c = this.addConstant({ type: "function", value: i }), p = [];
    for (const u of this.currentScope.upvalues)
      p.push(u.isLocal ? 1 : 0), p.push(u.index);
    this.emit(a.OP_MAKE_CLOSURE, [c, i.upvalueCount, ...p], t, s);
  }
  // Scope management
  beginScope() {
    this.currentScope.scopeDepth++;
  }
  endScope() {
    for (this.currentScope.scopeDepth--; this.currentScope.locals.length > 0 && this.currentScope.locals[this.currentScope.locals.length - 1].depth > this.currentScope.scopeDepth; )
      this.currentScope.locals.pop().isCaptured ? this.emit(a.OP_CLOSE_UPVALUE, [], 0, 0) : this.emit(a.OP_POP, [], 0, 0);
  }
  declareLocal(e) {
    for (let t = this.currentScope.locals.length - 1; t >= 0; t--) {
      const s = this.currentScope.locals[t];
      if (s.depth < this.currentScope.scopeDepth) break;
      s.name === e && this.warnings.push({
        message: `Variable '${e}' already declared in this scope`,
        line: 0,
        column: 0
      });
    }
    return this.currentScope.locals.push({
      name: e,
      depth: -1,
      // Uninitialized
      isCaptured: !1
    }), this.currentScope.locals.length - 1;
  }
  markInitialized() {
    this.currentScope.locals.length > 0 && (this.currentScope.locals[this.currentScope.locals.length - 1].depth = this.currentScope.scopeDepth);
  }
  resolveLocal(e) {
    for (let t = this.currentScope.locals.length - 1; t >= 0; t--) {
      const s = this.currentScope.locals[t];
      if (s.name === e)
        return s.depth === -1 && this.errors.push({
          message: `Cannot use variable '${e}' in its own initializer`,
          line: 0,
          column: 0,
          length: e.length,
          source: ""
        }), t;
    }
    return -1;
  }
  resolveUpvalue(e) {
    if (this.currentScope.enclosing === null) return -1;
    const t = this.currentScope.enclosing;
    for (let s = t.locals.length - 1; s >= 0; s--)
      if (t.locals[s].name === e)
        return t.locals[s].isCaptured = !0, this.addUpvalue(s, !0);
    for (let s = 0; s < t.upvalues.length; s++)
      if (t.upvalues[s].index === this.resolveLocal(e))
        return this.addUpvalue(s, !1);
    return -1;
  }
  addUpvalue(e, t) {
    for (let s = 0; s < this.currentScope.upvalues.length; s++) {
      const r = this.currentScope.upvalues[s];
      if (r.index === e && r.isLocal === t)
        return s;
    }
    return this.currentScope.upvalues.push({ index: e, isLocal: t }), this.currentScope.upvalues.length - 1;
  }
  patchJump(e) {
    const t = this.chunk().code.length;
    this.chunk().code[e].operands[0] = t;
  }
}
function ie(n, e = {}) {
  const s = new se(n).parse();
  return s.errors.length > 0 ? {
    success: !1,
    errors: s.errors,
    warnings: []
  } : s.ast ? new re().compile(s.ast) : {
    success: !1,
    errors: [{
      message: "Failed to parse source code",
      line: 1,
      column: 1,
      length: 1,
      source: n.split(`
`)[0] || ""
    }],
    warnings: []
  };
}
function ue(n, e) {
  const s = e.split(`
`)[n.line - 1] || "";
  let r = `Error at line ${n.line}, column ${n.column}:
`;
  return r += `  ${s}
`, r += `  ${" ".repeat(n.column - 1)}${"~".repeat(n.length)}
`, r += `  ${n.message}
`, n.suggestion && (r += `  Suggestion: ${n.suggestion}
`), r;
}
function ae() {
  const n = new ee(), e = [];
  return n.setOutputHandler((r) => {
    e.push(r);
  }), {
    vm: n,
    execute: (r) => {
      e.length = 0;
      try {
        const i = ie(r);
        if (!i.success || !i.chunk) {
          const p = i.errors.map((u) => ue(u, r));
          return {
            success: !1,
            output: e,
            error: p.join(`
`)
          };
        }
        return {
          success: !0,
          value: n.run(i.chunk),
          output: [...e],
          bytecode: i.chunk
        };
      } catch (i) {
        return {
          success: !1,
          output: [...e],
          error: i instanceof Error ? i.message : "Unknown error"
        };
      }
    },
    executeChunk: (r) => {
      e.length = 0;
      try {
        return {
          success: !0,
          value: n.run(r),
          output: [...e],
          bytecode: r
        };
      } catch (i) {
        return {
          success: !1,
          output: [...e],
          error: i instanceof Error ? i.message : "Unknown error"
        };
      }
    },
    getCapabilities: () => n.getCapabilities(),
    reset: () => n.reset(),
    getState: () => n.getState()
  };
}
const S = ae();
let I = null, R = [];
S.vm.setUIUpdateHandler((n) => {
  I = n;
});
function N(n) {
  switch (n.type) {
    case "null":
      return null;
    case "boolean":
    case "number":
    case "string":
      return n.value;
    case "array":
      return n.value.map(N);
    case "object":
      return Object.fromEntries([...n.value].map(([e, t]) => [e, N(t)]));
    case "ui_node":
      return w(n.value);
    case "function":
    case "closure":
    case "native":
    case "module":
      return;
  }
}
function w(n) {
  return {
    id: n.id,
    type: n.type,
    props: Object.fromEntries([...n.props].map(([e, t]) => [e, N(t)])),
    events: [...n.eventHandlers.keys()],
    children: n.children.map(w)
  };
}
function M(n) {
  return n == null ? { type: "null" } : typeof n == "string" ? { type: "string", value: n } : typeof n == "number" ? { type: "number", value: n } : typeof n == "boolean" ? { type: "boolean", value: n } : Array.isArray(n) ? { type: "array", value: n.map(M) } : typeof n == "object" ? {
    type: "object",
    value: new Map(Object.entries(n).map(([e, t]) => [e, M(t)]))
  } : { type: "null" };
}
function C() {
  return I ? w(I) : null;
}
function oe(n) {
  S.reset(), I = null, R = [], S.vm.setOutputHandler((t) => R.push(t));
  const e = S.execute(n);
  return {
    success: e.success,
    error: e.error,
    output: [...R],
    uiTree: C()
  };
}
function ce(n, e, t = {}) {
  return S.vm.dispatchUIEvent(n, e.toLowerCase(), M(t)), { uiTree: C(), output: [...R] };
}
export {
  ce as dispatch,
  oe as run
};
