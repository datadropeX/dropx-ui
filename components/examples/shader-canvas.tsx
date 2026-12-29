'use client';

import * as React from 'react';
import { ShaderCanvas } from '@/registry/dropx/ui/shader-canvas';
import { Slider } from '@/registry/dropx/ui/slider';

/** Water in a photo: The picture stays under the canvas, so it is there before WebGL starts and where WebGL is missing. */
export function ShaderCanvasWater() {
  const water = `void main() {
    float depth = clamp((v.y - .72) / .28, 0., 1.);
    float wave = noise(vec2(v.x * 14., v.y * 70. - t * 1.6)) - .5;
    vec2 u = v + vec2(wave * .012, wave * .008) * depth;
    gl_FragColor = vec4(texture2D(s, u).rgb + wave * .08 * depth, 1.);
  }`;
  return (
    <div className="relative aspect-[3/2] w-full max-w-lg overflow-hidden rounded-2xl">
      <img src="/media/harbor.webp" alt="Sailing boat on calm water at dawn" className="absolute inset-0 size-full" />
      <ShaderCanvas image="/media/harbor.webp" fragment={water} />
    </div>
  );
}

/** Without a photo: Draw the whole thing in the shader and pass your own values with uniforms. */
export function ShaderCanvasUniforms() {
  const [calm, setCalm] = React.useState(40);
  const lines = `uniform float calm;
  void main() {
    float wave = noise(vec2(v.x * 5. + t * .4, floor(v.y * 26.))) * (1. - calm);
    float line = smoothstep(.5, .42, abs(fract(v.y * 26.) - .5) + .3 - wave * .5);
    gl_FragColor = vec4(mix(vec3(.10, .09, .24), vec3(.62, .60, 1.), line), 1.);
  }`;
  return (
    <div className="grid w-full max-w-lg gap-5">
      <div className="relative h-52 overflow-hidden rounded-2xl"><ShaderCanvas fragment={lines} uniforms={() => ({ calm: calm / 100 })} redrawKey={calm} /></div>
      <Slider aria-label="Calm" value={[calm]} onValueChange={([next]) => setCalm(next)} />
    </div>
  );
}
