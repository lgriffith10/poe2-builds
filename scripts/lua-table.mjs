// Parses a Lua table literal ("return { ... }", as in Path of Building's TreeData/<version>/tree.lua) into plain JS.
// Tables whose keys are 1..n integers (gaps allowed, as in PoB's `groups`) become arrays, with null in the gaps;
// other tables become objects. Checked against PoB 0.5, where tree.lua and tree.json hold the same data.
export function parseLuaTable(src) {
  let i = src.indexOf("{");
  const ws = () => {
    for (;;) {
      while (/\s/.test(src[i])) i++;
      if (src.startsWith("--", i)) while (i < src.length && src[i] !== "\n") i++;
      else return;
    }
  };
  const ESC = { n: "\n", t: "\t", r: "\r", "\\": "\\", '"': '"', "'": "'" };
  function str() {
    const q = src[i++];
    let out = "";
    while (src[i] !== q) {
      if (src[i] === "\\") {
        const c = src[++i];
        if (/\d/.test(c)) {
          let d = "";
          while (d.length < 3 && /\d/.test(src[i])) d += src[i++];
          out += String.fromCharCode(Number(d));
          continue;
        }
        out += ESC[c] ?? c;
        i++;
      } else out += src[i++];
    }
    i++;
    return out;
  }
  function value() {
    ws();
    const c = src[i];
    if (c === "{") return table();
    if (c === '"' || c === "'") return str();
    const m = /^(true|false|nil|-?(?:\d+\.?\d*(?:[eE][-+]?\d+)?|\.\d+))/.exec(src.slice(i, i + 40));
    if (!m) throw new Error(`Unexpected Lua value at ${i}: ${src.slice(i, i + 40)}`);
    i += m[0].length;
    return m[0] === "true" ? true : m[0] === "false" ? false : m[0] === "nil" ? null : Number(m[0]);
  }
  function table() {
    i++;
    const entries = [];
    let auto = 1;
    for (;;) {
      ws();
      if (src[i] === "}") {
        i++;
        break;
      }
      let key;
      if (src[i] === "[") {
        i++;
        key = value();
        ws();
        i++; // ]
        ws();
        i++; // =
      } else {
        const m = /^([A-Za-z_]\w*)\s*=(?!=)/.exec(src.slice(i, i + 200));
        if (m) {
          key = m[1];
          i += m[0].length;
        } else key = auto++;
      }
      entries.push([key, value()]);
      ws();
      if (src[i] === "," || src[i] === ";") i++;
    }
    if (!entries.length) return [];
    const max = Math.max(...entries.map(([k]) => (typeof k === "number" ? k : Infinity)));
    if (entries.every(([k]) => Number.isInteger(k) && k > 0) && max <= entries.length * 1.1) {
      const arr = Array(max).fill(null);
      for (const [k, v] of entries) arr[k - 1] = v;
      return arr;
    }
    return Object.fromEntries(entries.map(([k, v]) => [String(k), v]));
  }
  return table();
}
