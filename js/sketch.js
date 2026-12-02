// "From first sketch to final key": a photograph that starts as a white-line blueprint on navy
// and develops into the finished home as you scroll.


// Pure WebGL (no library). Edges come from a Sobel filter on the photo itself,
// so the drawing always matches the picture exactly.

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() { vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uScale;    // cover-fit: fraction of the image visible on each axis
uniform vec2 uTexel;    // one screen pixel, in image uv
uniform vec2 uRes;      // canvas size in pixels
uniform float uProg;    // 0 → 1

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * noise(p); p *= 2.03; a *= 0.5; } return s; }
float lum(vec2 uv) { return dot(texture2D(uTex, uv).rgb, vec3(0.299, 0.587, 0.114)); }

void main() {
  vec2 uv = (vUv - 0.5) * uScale + 0.5;
  vec2 d = uTexel * 1.4;
  float tl = lum(uv + vec2(-d.x, d.y)), tc = lum(uv + vec2(0.0, d.y)), tr = lum(uv + d);
  float ml = lum(uv - vec2(d.x, 0.0)), mr = lum(uv + vec2(d.x, 0.0));
  float bl = lum(uv - d), bc = lum(uv - vec2(0.0, d.y)), br = lum(uv + vec2(d.x, -d.y));
  float gx = -tl - 2.0 * ml - bl + tr + 2.0 * mr + br;
  float gy = -tl - 2.0 * tc - tr + bl + 2.0 * bc + br;
  float edge = smoothstep(0.15, 0.48, length(vec2(gx, gy)));

  vec3 photo = texture2D(uTex, uv).rgb;
  float n = fbm(vUv * vec2(4.0, 3.0) + 3.7);   // 0..1

  // 1 · white blueprint lines: a quarter already drawn, the rest sweeps in from the left
  float pDraw = clamp(0.28 + uProg / 0.3, 0.0, 1.0);
  float lines = smoothstep(0.0, 0.07, pDraw * 1.35 - (vUv.x * 0.95 + n * 0.32));

  // drafting grid on the blueprint
  vec2 px = vUv * uRes;
  float cell = 42.0 * (uRes.y / 760.0);
  vec2 gp = abs(mod(px, cell) - cell * 0.5);
  float grid = 1.0 - smoothstep(cell * 0.5 - 1.2, cell * 0.5, max(gp.x, gp.y));

  // 2 · materials wash in from the ground up (foundation first, roof last).
  //     n is 0..1, so nothing shows until pBuild starts: no stray patches at the beginning.
  float pBuild = clamp((uProg - 0.3) / 0.48, 0.0, 1.0);
  float built = smoothstep(0.0, 0.12, pBuild * 1.5 - (vUv.y + n * 0.38));

  // 3 · full colour and light at the end
  float sat = smoothstep(0.72, 1.0, uProg);
  float g = dot(photo, vec3(0.299, 0.587, 0.114));
  vec3 washed = mix(vec3(g) * vec3(0.93, 0.98, 1.04) * 0.9 + 0.06, photo, sat);

  vec3 paper = vec3(0.075, 0.2, 0.36);         // blueprint blue
  vec3 ink = vec3(0.93, 0.96, 1.0);            // white lines
  vec3 col = paper;
  col = mix(col, vec3(0.2, 0.36, 0.55), grid * 0.55 * (1.0 - built));
  col = mix(col, ink, edge * lines * 0.92);
  col = mix(col, washed, built);
  col = mix(col, ink, edge * lines * 0.18 * built * (1.0 - sat));   // lines linger under the wash
  col += (hash(px) - 0.5) * 0.02 * (1.0 - sat);                     // paper tooth
  gl_FragColor = vec4(col, 1.0);
}`;

export function createSketch(canvas, src) {
  // preserveDrawingBuffer keeps the last frame on screen between scroll updates (no flicker)
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: true });
  if (!gl) return null;

  const compile = (type, code) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, code); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const u = (name) => gl.getUniformLocation(prog, name);
  const uScale = u('uScale'), uTexel = u('uTexel'), uRes = u('uRes'), uProg = u('uProg');

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([19, 51, 92, 255]));

  let imgW = 1, imgH = 1, progress = 0, loaded = false;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
    const A = w / h, I = imgW / imgH;
    const sx = A > I ? 1 : A / I, sy = A > I ? I / A : 1;
    gl.uniform2f(uScale, sx, sy);
    gl.uniform2f(uTexel, sx / w, sy / h);
    gl.uniform2f(uRes, w, h);
    draw(); // synchronously: resizing clears the canvas, so redraw in the same frame (no blank flash)
  }
  function draw() {
    gl.uniform1f(uProg, loaded ? progress : 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  const ready = new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => {
      imgW = img.naturalWidth; imgH = img.naturalHeight;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      loaded = true; resize(); resolve();
    };
    img.onerror = reject;
    img.src = src;
  });

  new ResizeObserver(resize).observe(canvas);
  resize();

  return {
    ready,
    setProgress(p) { if (p !== progress) { progress = p; draw(); } },
  };
}
