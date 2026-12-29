// The blog and projects footers: a video on white paper, drawn with the paper
// cut away, so the leaves at its top make the edge of the footer and the page
// shows between them. Where the footer is taller than the picture, the band of
// leaves under that edge is repeated down the middle. With reduced motion, or
// before the video arrives, its first frame is drawn the same way.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

const VERT = `
attribute vec2 p;
varying vec2 q;
void main() {
  q = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
  gl_Position = vec4(p, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
uniform sampler2D tex;
uniform vec2 size;   // the canvas
uniform vec2 pic;    // the picture as drawn
uniform float cut;   // the paper ends here, as a share of the picture's height
uniform float to;    // and the band of leaves that can repeat ends here
uniform float shade; // how much darker the leaves are under the words
uniform float sides; // 1 when the words are in two columns at the sides
uniform vec2 clear;  // how far from the middle the shade starts and is full
uniform float dark;  // 1 on the dark page, where a pale fringe would show
varying vec2 q;

float mirror(float x) { return 1.0 - abs(mod(x, 2.0) - 1.0); }
float shift(float k) { return (fract(sin(k * 127.1 + 3.7) * 43758.5453) - 0.5) * 0.6; }
vec3 look(float u, float v) { return texture2D(tex, vec2(mirror(u), v)).rgb; }

void main() {
  float u = (q.x * size.x - (size.x - pic.x) * 0.5) / pic.x;
  float t = q.y * size.y / pic.y;
  float extra = max(size.y / pic.y - 1.0, 0.0);
  float band = to - cut;
  float v = t;
  vec3 c;

  if (t < cut) {
    c = look(u, t);
  } else if (t > to + extra) {
    v = t - extra;
    c = look(u, v);
  } else {
    v = cut;
    float s = t - cut;
    float len = band + extra;
    float n = s / band;
    vec3 a = look(u + shift(floor(n)), cut + fract(n) * band);
    vec3 b = look(u + shift(floor(n + 0.5) + 11.0), cut + fract(n + 0.5) * band);
    c = mix(b, a, 1.0 - abs(2.0 * fract(n) - 1.0));
    // it meets the picture above and below without a seam
    c = mix(c, look(u, cut + min(s, band)), 1.0 - smoothstep(0.0, band * 0.7, s));
    c = mix(c, look(u, to - min(len - s, band)), 1.0 - smoothstep(0.0, band * 0.7, len - s));
    // and is only stretched a little when there is little to fill
    float fill = clamp(extra / (band * 0.5), 0.0, 1.0);
    c = mix(look(u, cut + s * band / len), c, fill);
  }

  float alpha = 1.0;
  if (v < cut) {
    float white = min(c.r, min(c.g, c.b));
    if (dark > 0.5) {
      // on the dark page, pull the edge in by about a pixel of the picture
      vec2 px = vec2(1.0 / 1280.0, 1.0 / 720.0);
      float near = 0.0;
      for (int i = 0; i < 4; i++) {
        vec2 o = i == 0 ? vec2(px.x, 0.0) : i == 1 ? vec2(-px.x, 0.0) : i == 2 ? vec2(0.0, px.y) : vec2(0.0, -px.y);
        vec3 n = look(u + o.x, v + o.y);
        near = max(near, min(n.r, min(n.g, n.b)));
      }
      white = max(white, mix(white, near, 0.8));
      alpha = 1.0 - smoothstep(0.52, 0.88, white);
    } else {
      alpha = 1.0 - smoothstep(0.78, 0.95, white);
    }
  }
  vec3 rgb = max(c - (1.0 - alpha), 0.0); // takes the white back out of soft edges

  // loose leaves fade in from the top, so none is sliced flat by the edge
  float enter = smoothstep(0.0, 0.11, t);
  rgb *= enter;
  alpha *= enter;

  // in two columns it reaches the foot of the picture; on a phone it stops
  // above whoever lives there
  float foot = extra + mix(0.46, 0.94, sides);
  float under = smoothstep(cut * 0.55, cut + 0.06, t) * (1.0 - smoothstep(foot, foot + 0.2, t));
  under *= mix(1.0, smoothstep(clear.x, clear.y, abs(q.x - 0.5)), sides);
  rgb *= 1.0 - shade * under;

  gl_FragColor = vec4(rgb, alpha);
}`;

document.querySelectorAll<HTMLElement>('[data-scene]').forEach((box) => {
  const canvas = box.querySelector('canvas');
  if (!canvas) return;
  // a phone draws the picture 900 px wide, so the smaller file looks the same
  const small = matchMedia('(max-width: 820px)').matches;

  // set up when the footer comes near, so it costs nothing while the page loads
  const start = () => {
    const gl = canvas.getContext('webgl', { antialias: false });
    if (!gl) return;

    const program = gl.createProgram()!;
    for (const [type, code] of [
      [gl.VERTEX_SHADER, VERT],
      [gl.FRAGMENT_SHADER, FRAG],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, code);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);

    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

    const at = (name: string) => gl.getUniformLocation(program, name);
    for (const name of ['cut', 'to', 'shade']) gl.uniform1f(at(name), Number(box.dataset[name]));

    const image = new Image();
    let video: HTMLVideoElement | undefined;
    let source: TexImageSource | undefined;
    let visible = false;
    let asked = false;

    const draw = () => {
      const width = box.clientWidth;
      const height = box.clientHeight;
      if (!source || !width || !height) return;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      const narrow = width <= 820;
      const wide = Math.max(width, narrow ? 900 : 1280);
      gl.uniform2f(at('size'), width, height);
      gl.uniform2f(at('pic'), wide, (wide * 9) / 16);
      gl.uniform1f(at('sides'), narrow ? 0 : 1);
      gl.uniform2f(at('clear'), width < 1200 ? 0 : 0.1, width < 1200 ? 0.09 : 0.24);
      gl.uniform1f(at('dark'), document.documentElement.dataset.theme === 'dark' ? 1 : 0);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      // the words turn light only once there is something dark behind them
      box.parentElement?.classList.add('is-drawn');
    };

    // redrawn whenever the video has moved on
    let running = false;
    let drawn = -1;
    const frame = () => {
      if (!video || video.paused) {
        running = false;
        return;
      }
      // the screen refreshes more often than the film changes
      if (video.readyState >= 2 && Math.abs(video.currentTime - drawn) > 0.03) {
        drawn = video.currentTime;
        source = video;
        draw();
      }
      requestAnimationFrame(frame);
    };

    const play = () => {
      if (still) return;
      if (!video) {
        video = document.createElement('video');
        video.muted = video.loop = video.playsInline = true;
        video.src = (small && box.dataset.srcSmall) || box.dataset.src!;
        video.addEventListener('playing', () => {
          if (running) return;
          running = true;
          frame();
        });
      }
      video.play().catch(() => {});
    };

    image.addEventListener('load', () => {
      source ??= image;
      draw();
    });

    new ResizeObserver(draw).observe(box);
    // a still picture has to be drawn again when the theme changes
    new MutationObserver(draw).observe(document.documentElement, { attributeFilter: ['data-theme'] });
    new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !asked) {
          asked = true;
          image.src = (small && box.dataset.stillSmall) || box.dataset.still!;
        }
        if (visible) play();
        else video?.pause();
      },
      { rootMargin: '300px' },
    ).observe(box);
  };

  const near = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      start();
    },
    { rootMargin: '300px' },
  );
  near.observe(box);
});

export {};
