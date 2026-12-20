import { useEffect, useRef } from 'react'
import { noise } from '../data'

// Flowing monochrome "silk smoke" — stands in for the original Framer canvas component.
const FRAG = `
precision mediump float;
uniform vec2 r; uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<3;i++){v+=a*n(p);p=p*2.01+1.7;a*=.5;}return v;}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*r)/r.y;
  vec2 p=uv*.8;
  vec2 q=vec2(fbm(p+t*.03),fbm(p+vec2(5.2,1.3)-t*.025));
  float f=fbm(p+1.8*q);
  float s=sin((p.x*1.3-p.y*1.1+f*3.2)*2.2+t*.1);
  float smoke=pow(max(s,0.),2.)*.4;
  float edge=pow(1.-abs(s-.35),18.)*.7;
  float c=(smoke+edge)*(.3+f*1.2);
  c*=1.-smoothstep(.75,1.3,length(uv*vec2(.6,1.)));
  gl_FragColor=vec4(vec3(c),1.);
}`
const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'

export default function ShaderBg() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const gl = canvas.getContext('webgl')
    if (!gl) return // no WebGL: the black background still reads fine

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    gl.useProgram(prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    const uR = gl.getUniformLocation(prog, 'r')
    const uT = gl.getUniformLocation(prog, 't')

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let visible = true
    let raf = 0
    const draw = (ms: number) => {
      gl.uniform1f(uT, still ? 20 : 20 + ms / 1000)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const loop = (ms: number) => {
      if (visible) draw(ms)
      raf = requestAnimationFrame(loop)
    }
    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 1.5)
      canvas.width = canvas.clientWidth * dpr
      canvas.height = canvas.clientHeight * dpr
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uR, canvas.width, canvas.height)
      draw(performance.now())
    }
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas.closest('section, footer') ?? canvas)
    if (!still) raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [])

  return (
    <div className="shader-bg" aria-hidden>
      <canvas ref={ref} />
      <div className="shader-bg__noise" style={{ backgroundImage: `url(${noise})` }} />
    </div>
  )
}
