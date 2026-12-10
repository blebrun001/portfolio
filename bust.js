// The local mesh stores a vertex count and index count, then packed XYZ/UV
// vertices (three signed shorts, two unsigned shorts) and 16-bit indices.
const canvas = document.querySelector(".bust-view");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const asset = name => new URL("assets/profile/web/" + name, import.meta.url);

async function startPortrait() {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
  if (!gl) return;

  const textureImage = new Image();
  textureImage.src = asset("bust-color.webp");
  const [mesh] = await Promise.all([
    fetch(asset("bust.mesh")).then(response => {
      if (!response.ok) throw new Error("Missing bust geometry");
      return response.arrayBuffer();
    }),
    textureImage.decode(),
  ]);

  function shader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    return shader;
  }
  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, `
    attribute vec3 position;
    attribute vec2 uv;
    uniform vec2 rotation;
    uniform float aspect;
    varying vec2 texCoord;
    void main() {
      float x = dot(position.xz, rotation);
      float depth = dot(position.xz, vec2(-rotation.y, rotation.x));
      gl_Position = vec4(x * 0.92 / aspect, position.y * 0.92, -depth, 1.0);
      texCoord = uv;
    }`));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, `
    precision mediump float;
    uniform sampler2D surface;
    varying vec2 texCoord;
    void main() { gl_FragColor = texture2D(surface, texCoord); }`));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const [vertices, indices] = new Uint32Array(mesh, 0, 2);
  function buffer(target, data) {
    gl.bindBuffer(target, gl.createBuffer());
    gl.bufferData(target, data, gl.STATIC_DRAW);
  }
  buffer(gl.ARRAY_BUFFER, new Uint8Array(mesh, 8, vertices * 10));
  buffer(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(mesh, 8 + vertices * 10, indices));
  function attribute(name, components, type, offset) {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, components, type, true, 10, offset);
  }
  attribute("position", 3, gl.SHORT, 0);
  attribute("uv", 2, gl.UNSIGNED_SHORT, 6);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, textureImage);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(1, 1, 1, 1);
  const rotation = gl.getUniformLocation(program, "rotation");
  const aspect = gl.getUniformLocation(program, "aspect");

  let startIntensity = 0;
  let target = Math.random();
  let intensity = 0;
  let transitionElapsed = 0;
  let transitionDuration = 2 + Math.random() * 2;
  let angle = 0.29;
  let previousFrame;
  let frame = 0;
  let visible = true;

  function draw(now) {
    frame = 0;
    const dt = previousFrame === undefined ? 0 : (now - previousFrame) / 1000;
    previousFrame = now;
    // Spend 20% longer in the finer half of the pixelation range.
    transitionElapsed += dt / (intensity < 0.5 ? 1.2 : 1);
    if (transitionElapsed >= transitionDuration) {
      startIntensity = target;
      target = Math.random();
      transitionElapsed = 0;
      transitionDuration = 2 + Math.random() * 2;
    }
    intensity = startIntensity + (target - startIntensity) * (transitionElapsed / transitionDuration);
    angle = (angle + dt * Math.PI / 5) % (2 * Math.PI);
    const box = canvas.parentElement.getBoundingClientRect();
    const width = Math.max(1, Math.round(165 * Math.pow(10 / 165, intensity)));
    const height = Math.max(1, Math.round(width * box.height / (box.width || 1)));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.uniform1f(aspect, width / height);
    gl.uniform2f(rotation, Math.cos(angle), Math.sin(angle));
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, indices, gl.UNSIGNED_SHORT, 0);
    canvas.hidden = false;
    frame = requestAnimationFrame(draw);
  }

  function schedule() {
    cancelAnimationFrame(frame);
    previousFrame = undefined;
    if (still.matches || gl.isContextLost()) canvas.hidden = true;
    else if (visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  canvas.addEventListener("webglcontextlost", schedule);
  still.addEventListener("change", schedule);
  document.addEventListener("visibilitychange", schedule);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(canvas.parentElement);
  schedule();
}

function initialize() {
  if (still.matches) return;
  still.removeEventListener("change", initialize);
  startPortrait().catch(() => { canvas.hidden = true; });
}
still.addEventListener("change", initialize);
initialize();
