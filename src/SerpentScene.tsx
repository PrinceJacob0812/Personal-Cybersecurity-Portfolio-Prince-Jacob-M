import { useEffect, useRef } from 'react'

type V = [number, number, number]
type Face = { points: V[]; normal: V; center: V; color: number; shine: number }
const add = (a: V, b: V): V => [a[0]+b[0],a[1]+b[1],a[2]+b[2]]
const sub = (a: V, b: V): V => [a[0]-b[0],a[1]-b[1],a[2]-b[2]]
const mul = (a: V, n: number): V => [a[0]*n,a[1]*n,a[2]*n]
const cross = (a: V, b: V): V => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const dot = (a: V, b: V) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const unit = (a: V): V => mul(a,1/(Math.hypot(...a)||1))
const mix = (a: V,b: V,t: number): V => add(mul(a,1-t),mul(b,t))
const bez = (a: V,b: V,c: V,d: V,t: number): V => mix(mix(mix(a,b,t),mix(b,c,t),t),mix(mix(b,c,t),mix(c,d,t),t),t)
const TAU = Math.PI*2

// A swept, tapered mesh forms the body. The head and hood are separate meshes.
function spine(t: number, time: number): V {
  if (t < .72) {
    const u=t/.72, a=-3*Math.PI+4*Math.PI*u
    const r=.98-.27*u
    return [r*Math.cos(a),-1.02+.79*u+.035*Math.sin(a+time),(.83-.2*u)*Math.sin(a)]
  }
  const u=(t-.72)/.28
  const start: V=[-.71,-.23+.035*Math.sin(Math.PI+time),0]
  return bez(start,[-.72,.48,.02],[-.12,.94,.05],[.31,1.01,.12],u)
}
function surface(t: number, a: number, time: number, lift=0): V {
  const p=spine(t,time)
  const tangent=unit(sub(spine(Math.min(1,t+.001),time),spine(Math.max(0,t-.001),time)))
  const side=unit(cross(tangent,[0,1,0]))
  const up=unit(cross(side,tangent))
  const radius=.018+.155*Math.min(1,t/.16)+.04*Math.sin(Math.PI*t)
  const n=add(mul(side,Math.cos(a)),mul(up,Math.sin(a)))
  return add(p,mul(n,radius+lift))
}
function push(faces: Face[], points: V[], normal: V, color=0, shine=1) {
  const center=mul(points.reduce((a,b)=>add(a,b),[0,0,0] as V),1/points.length)
  faces.push({points,normal:unit(normal),center,color,shine})
}
function build(time: number): Face[] {
  const f: Face[]=[]
  const rows=144, sides=16
  for(let i=0;i<rows;i++) for(let j=0;j<sides;j++) {
    const t=i/rows, t1=(i+1)/rows, a=j/sides*TAU, b=(j+1)/sides*TAU
    const pts=[surface(t,a,time),surface(t1,a,time),surface(t1,b,time),surface(t,b,time)]
    const n=sub(surface((t+t1)/2,(a+b)/2,time),spine((t+t1)/2,time))
    push(f,pts,n,0,1)
    // Raised overlapping scales catch the violet rim light.
    if(i>9 && i<rows-3 && (i+j)%2===0) {
      const mid=(t+t1)/2, ang=(a+b)/2, dt=.72/rows
      const p=[surface(mid-dt,ang,time,.006),surface(mid,ang-(b-a)*.42,time,.009),surface(mid+dt,ang,time,.006),surface(mid,ang+(b-a)*.42,time,.009)]
      push(f,p,n,1,.8)
    }
  }
  // A flared cobra hood with a raised, curved front and fluted ribs.
  function hood(u: number,v: number,back: number): V {
    const width=.025+.50*Math.sin(Math.PI*v)**.8
    const x=-.34+.39*v+(u*2-1)*width
    const z=.02+back*(.035+.24*Math.sin(Math.PI*u)*Math.sin(Math.PI*v))
    return [x,.035+1.02*v,z]
  }
  for(const back of [-1,1]) for(let i=0;i<24;i++) for(let j=0;j<28;j++) {
    const u=j/28,v=i/24,u1=(j+1)/28,v1=(i+1)/24
    push(f,[hood(u,v,back),hood(u1,v,back),hood(u1,v1,back),hood(u,v1,back)],
      [(u-.5)*.65,(v-.5)*.25,back],0,1.1)
  }
  // Violet ridges follow the hood's curvature and converge at its base.
  for(let rib=0;rib<=10;rib++) for(let k=0;k<22;k++) {
    const v=.06+k/22*.88,v1=.06+(k+1)/22*.88
    const lane=(rib/10-.5)*1.86
    const u=.5+lane*(.22+.28*v),u1=.5+lane*(.22+.28*v1)
    const p=(x: number,y: number): V => {const q=hood(x,y,1);return [q[0],q[1],q[2]+.009]}
    const w=rib===0||rib===10 ? .014 : .007
    push(f,[p(u-w,v),p(u+w,v),p(u1+w,v1),p(u1-w,v1)],[lane*.25,.1,1],5,1)
  }
  // Sculpted tapered head, with a broad brow and narrow snout.
  function head(u: number,a: number): V {
    const x=.12+.79*u
    const r=Math.sin(Math.PI*(.09+.88*u))**.65
    return [x,1.015-.08*u+.22*r*Math.sin(a),.12+.27*r*Math.cos(a)]
  }
  for(let i=0;i<26;i++) for(let j=0;j<24;j++) {
    const u=i/26,v=(i+1)/26,a=j/24*TAU,b=(j+1)/24*TAU
    const n: V=[.28,Math.sin((a+b)/2),Math.cos((a+b)/2)]
    push(f,[head(u,a),head(v,a),head(v,b),head(u,b)],n,1,1.2)
  }
  // Eyes are jewel-shaped, inset on either side of the head.
  for(const s of [-1,1]) {
    const z=.12+s*.246
    push(f,[[.53,1.05,z],[.62,1.105,z+s*.012],[.75,1.045,z-s*.035],[.63,1.008,z+s*.014]],[.25,.35,s],3,1)
    push(f,[[.625,1.095,z+s*.019],[.65,1.05,z+s*.021],[.632,1.018,z+s*.019],[.619,1.05,z+s*.021]],[.2,0,s],4,1)
  }
  // A dark mouth seam and a slender forked tongue complete the silhouette.
  for(const s of [-1,1]) {
    const z=.12+s*.22
    push(f,[[.60,.952,z],[.75,.925,.12+s*.16],[.89,.929,.12+s*.045],[.75,.94,.12+s*.17]],[.1,.1,s],4,1)
  }
  push(f,[[.87,.93,.105],[1.03,.91,.105],[1.11,.925,.072],[1.03,.924,.125],[.87,.944,.13]],[0,1,0],5,1)
  push(f,[[1.01,.921,.11],[1.09,.91,.16],[1.05,.923,.12]],[0,1,0],5,1)
  return f
}

export default function SerpentScene() {
  const canvas=useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    const el=canvas.current
    if(!el) return
    const ctx=el.getContext('2d')
    if(!ctx) return
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
    const mesh=build(0)
    let width=0,height=0,frame=0,last=0,visible=true,start=performance.now()
    function draw(ms: number) {
      if(!ctx || !width || !height) return
      const time=motion.matches?0:(ms-start)*.001
      const yaw=.28*Math.sin(time*.35)-.16, pitch=.22+.045*Math.cos(time*.4)
      const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch)
      function rotate(p: V): V {
        const x=p[0]*cy+p[2]*sy, z=-p[0]*sy+p[2]*cy
        return [x,p[1]*cp-z*sp,p[1]*sp+z*cp]
      }
      const scale=Math.min(width/2.8,height/2.65)
      function project(p: V): [number,number,number] {
        const bend=.045*Math.sin(time*1.5+p[1]*3)*(p[1]+1)/2
        const q=rotate([p[0]+bend,p[1],p[2]+bend*.6]), k=4.8/(4.8-q[2])
        return [width/2+q[0]*scale*k,height/2-q[1]*scale*k,q[2]]
      }
      ctx.clearRect(0,0,width,height)
      const glow=ctx.createRadialGradient(width*.5,height*.55,0,width*.5,height*.55,Math.min(width,height)*.52)
      glow.addColorStop(0,'rgba(112,35,215,.23)')
      glow.addColorStop(.55,'rgba(77,20,155,.12)')
      glow.addColorStop(1,'rgba(28,5,55,0)')
      ctx.fillStyle=glow;ctx.fillRect(0,0,width,height)
      // Fine orbiting arcs behind the sculpture.
      ctx.save()
      ctx.translate(width/2,height*.54)
      ctx.rotate(-.3+Math.sin(time*.16)*.08)
      for(let i=0;i<3;i++) {
        ctx.beginPath()
        ctx.ellipse(0,scale*.36,scale*(1.04+i*.06),scale*(.30+i*.025),0,time*.12+i*2,time*.12+i*2+2.8)
        ctx.strokeStyle='rgba(167,91,255,'+(.24-i*.055)+')';ctx.lineWidth=1;ctx.stroke()
      }
      ctx.restore()
      const faces=mesh.map(f=>({f,z:rotate(f.center)[2]})).sort((a,b)=>a.z-b.z)
      const light=unit([-.5,.9,1]), rim=unit([.8,.3,-1]), half=unit(add(light,[0,0,1]))
      for(const {f} of faces) {
        const n=rotate(f.normal), diffuse=Math.max(0,dot(n,light)), edge=Math.max(0,dot(n,rim))
        const spec=Math.pow(Math.max(0,dot(n,half)),24)*f.shine
        let r=12+32*diffuse+65*edge+105*spec
        let g=8+16*diffuse+25*edge+69*spec
        let b=22+53*diffuse+132*edge+175*spec
        if(f.color===1) {r+=17;g+=8;b+=26}
        if(f.color===2) {r+=23;g+=8;b+=37}
        if(f.color===3) {r=195;g=106;b=255}
        if(f.color===4) {r=20;g=5;b=32}
        if(f.color===5) {r+=55;g+=23;b+=94}
        ctx.beginPath()
        f.points.forEach((p,i)=>{const q=project(p);if(i===0)ctx.moveTo(q[0],q[1]);else ctx.lineTo(q[0],q[1])})
        ctx.closePath()
        ctx.fillStyle='rgb('+Math.min(255,r|0)+','+Math.min(255,g|0)+','+Math.min(255,b|0)+')'
        ctx.fill()
      }
      // Small drifting violet motes around the silhouette.
      for(let i=0;i<25;i++) {
        const a=i*2.399+time*.07, rad=scale*(.92+(i%5)*.065)
        const x=width/2+Math.cos(a)*rad, y=height/2+Math.sin(a)*rad*.8
        ctx.fillStyle='rgba(195,135,255,'+(.2+.35*(.5+.5*Math.sin(time*1.6+i)))+')'
        ctx.beginPath();ctx.arc(x,y,.65+(i%3)*.24,0,TAU);ctx.fill()
      }
    }
    function tick(ms: number) {
      if(!visible) {frame=0;return}
      if(ms-last>40) {draw(ms);last=ms}
      if(!motion.matches) frame=requestAnimationFrame(tick)
      else frame=0
    }
    function schedule() {if(!frame && visible) frame=requestAnimationFrame(tick)}
    function resize() {
      if(!el || !ctx) return
      const rect=el.getBoundingClientRect(), dpr=Math.min(window.devicePixelRatio||1,1.5)
      width=rect.width;height=rect.height
      el.width=Math.round(width*dpr);el.height=Math.round(height*dpr)
      ctx.setTransform(dpr,0,0,dpr,0,0)
      schedule()
    }
    const size=new ResizeObserver(resize)
    const intersection=new IntersectionObserver(entries=>{
      visible=entries[0].isIntersecting
      if(!visible && frame) {cancelAnimationFrame(frame);frame=0}
      if(visible) schedule()
    })
    const change=()=>schedule()
    size.observe(el);intersection.observe(el);motion.addEventListener('change',change)
    resize()
    return ()=>{size.disconnect();intersection.disconnect();motion.removeEventListener('change',change);if(frame)cancelAnimationFrame(frame)}
  },[])
  return <div className="shinzo-scene" role="img" aria-label="Animated black and violet three-dimensional cobra coiled beneath its raised hood"><canvas ref={canvas} aria-hidden="true" /></div>
}
