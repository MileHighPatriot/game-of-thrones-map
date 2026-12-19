import * as T from 'three'
import { locationById, locations } from '../data/locations'
import { depth, W, D, noise, random } from './terrain'

// Each stand is planted against the same elevation samples as the landmarks.
// Two intersecting planes per tree preserve depth and silhouette in orbit.
export function forest(height: (x: number, z: number) => number, detail: boolean) {
  const trees = new T.InstancedBufferGeometry()
  const vertices: number[] = [],
    uvs: number[] = [],
    indices: number[] = []
  for (let i = 0; i < 2; i++) {
    const a = i * 4
    indices.push(a, a + 1, a + 2, a + 2, a + 1, a + 3)
    for (let j = 0; j < 4; j++) {
      const x = ((j % 2) - 0.5) * 0.53,
        y = Math.floor(j / 2)
      vertices.push(i ? x : 0, y, i ? 0 : x)
      uvs.push(j % 2, y)
    }
  }
  trees.setIndex(indices)
  trees.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  trees.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2))
  const rng = random(4135)
  const data: number[] = []
  for (let i = 0; i < (detail ? 266000 : 116000); i++) {
    const x = rng() * W,
      z = rng() * D,
      y = height(x, z)
    if (y < 6 || y > 33 || z < 116 || z > 827 || (x > 700 && z > 540)) continue
    const density = noise(x / 44, z / 47) * 0.73 + noise(x / 16, z / 13) * 0.27
    if (density < 0.47 + rng() * 0.16 && Math.hypot(x - 310, z - depth(599)) > 65) continue
    if (
      locations.some(
        (p) =>
          Math.abs(x - p.x) < 65 &&
          Math.hypot(p.x - x, depth(p.y) - z) <
            (p.id === 'kings-landing' ? 62 : p.id === 'winterfell' ? 31 : p.kind === 'city' ? 27 : 18),
      )
    )
      continue
    const h = 1.8 + 4.2 * rng() ** 2
    const dx = x - locationById.winterfell.x,
      dz = z - depth(locationById.winterfell.y)
    if (
      (Math.abs(dx) < 34 && Math.abs(dz) < 20) ||
      (dz > 12 && dz < 49 && Math.abs(dx + (dz - 15) * 0.12) < 4)
    )
      continue
    data.push(x, y - 0.54, z, h)
  }
  const grove = random(62)
  const wf = locationById.winterfell
  for (let i = 0; i < (detail ? 180 : 105); i++) {
    const angle = grove() * Math.PI * 2,
      r = 2.17 + Math.sqrt(grove()) * 4.64
    const x = wf.x - 22 + Math.cos(angle) * r * 1.12,
      z = depth(wf.y) - 0.69 + Math.sin(angle) * r
    data.push(x, height(x, z) - 0.28, z, 1.55 + grove() * 2.3)
  }
  trees.setAttribute('tree', new T.InstancedBufferAttribute(new Float32Array(data), 4))
  trees.instanceCount = data.length / 4
  return trees
}

export const grow = /* glsl */ `
attribute vec4 tree;
varying vec2 needles;
vec3 growTree(vec3 pos,vec2 st){
  float angle=tree.x*11.31+tree.z;
  float s=sin(angle),c=cos(angle);
  pos.xz=mat2(c,s,-s,c)*pos.xz;
  float id=tree.z<391.&&tree.x<650.?3.:floor(fract(tree.x*83.13)*3.);
  needles=vec2((id+st.x*.94+.03)*.25,st.y);
  return tree.xyz+pos*tree.w;
}`
export const forestVertex =
  grow +
  /* glsl */ `
uniform float time,rise,range;
varying vec3 p;
void main(){
  p=growTree(position,uv);
  // Do not fill the lens with a nearby tree during a courtyard shot.
  if(range<100.&&distance(cameraPosition.xz,tree.xz)<6.){gl_Position=vec4(2.,2.,2.,1.);return;}
  p.y*=smoothstep(.1,.84,rise);
  p.x+=sin(time*1.6+tree.z)*.08*uv.y*uv.y;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`
