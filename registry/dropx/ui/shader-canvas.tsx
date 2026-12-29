'use client';

import * as React from 'react';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/registry/dropx/lib/utils';

type Uniform = number | [number, number] | [number, number, number];

type ShaderCanvasProps = Omit<React.ComponentProps<'canvas'>, 'children' | 'ref'> & {
  /** GLSL that sets gl_FragColor. It can use v (the place, 0 to 1 from the top left), t (seconds), r (size in pixels), s (your image), hash(vec2) and noise(vec2). */
  fragment: string;
  /** A picture the shader reads with texture2D(s, v). */
  image?: string;
  /** Your own values, read before every frame. Declare each one in the shader. */
  uniforms?: () => Record<string, Uniform>;
  /** Frames a second. Default 30. */
  fps?: number;
  /** The widest it draws, in pixels. Lower is lighter. Default 1600. */
  maxWidth?: number;
  /** Change it to draw once more while motion is reduced. */
  redrawKey?: React.Key;
};

const vertex = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
const helpers = `precision highp float;
varying vec2 v;uniform sampler2D s;uniform float t;uniform vec2 r;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) console.error(gl.getShaderInfoLog(shader));
  return shader;
}

/** Runs a small WebGL shader. It stops off screen and holds still for reduced motion. Without WebGL it stays clear, so put a picture under it. */
function ShaderCanvas({ fragment, image, uniforms, fps = 30, maxWidth = 1600, redrawKey, className, ...props }: ShaderCanvasProps) {
  const reduce = useReducedMotion();
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const values = React.useRef(uniforms);
  const draw = React.useRef<(() => void) | null>(null);

  React.useEffect(() => {
    values.current = uniforms;
  });

  React.useEffect(() => {
    const element = canvas.current;
    const gl = element?.getContext('webgl', { antialias: false });
    if (!element || !gl) return;
    let stopped = false;
    let frame = 0;
    let last = 0;
    let visible = true;
    const cleanups: (() => void)[] = [];

    function start(picture?: HTMLImageElement) {
      if (stopped || !element || !gl) return;
      const program = gl.createProgram()!;
      gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertex));
      gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, helpers + fragment));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const corner = gl.getAttribLocation(program, 'a');
      gl.enableVertexAttribArray(corner);
      gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
      if (picture) {
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, picture);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      }
      const places = new Map<string, WebGLUniformLocation | null>();
      const place = (name: string) => {
        if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name));
        return places.get(name)!;
      };
      const paint = (time: number) => {
        gl.uniform1f(place('t'), time / 1000);
        gl.uniform2f(place('r'), element.width, element.height);
        for (const [name, value] of Object.entries(values.current?.() ?? {})) {
          if (typeof value === 'number') gl.uniform1f(place(name), value);
          else if (value.length === 2) gl.uniform2f(place(name), ...value);
          else gl.uniform3f(place(name), ...value);
        }
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      const now = () => (reduce ? 20000 : performance.now());
      draw.current = () => paint(now());

      const size = new ResizeObserver(() => {
        const scale = Math.min(window.devicePixelRatio || 1, 1.5, maxWidth / Math.max(1, element.clientWidth));
        element.width = Math.max(1, element.clientWidth * scale);
        element.height = Math.max(1, element.clientHeight * scale);
        gl.viewport(0, 0, element.width, element.height);
        paint(now());
      });
      size.observe(element);
      const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
      seen.observe(element);
      cleanups.push(() => size.disconnect(), () => seen.disconnect(), () => gl.deleteProgram(program));

      const loop = (time: number) => {
        frame = requestAnimationFrame(loop);
        if (!visible || time - last < 1000 / fps - 2) return;
        last = time;
        paint(time);
      };
      if (!reduce) frame = requestAnimationFrame(loop);
    }

    if (image) {
      const picture = new Image();
      // Lets WebGL read a picture that comes from another address.
      picture.crossOrigin = 'anonymous';
      picture.onload = () => start(picture);
      picture.src = image;
    } else start();

    return () => {
      stopped = true;
      draw.current = null;
      cancelAnimationFrame(frame);
      cleanups.forEach((clean) => clean());
    };
  }, [fragment, image, fps, maxWidth, reduce]);

  React.useEffect(() => {
    if (reduce) draw.current?.();
  }, [redrawKey, reduce]);

  return <canvas ref={canvas} aria-hidden data-slot="shader-canvas" className={cn('absolute inset-0 size-full', className)} {...props} />;
}

export { ShaderCanvas };
export type { ShaderCanvasProps };
