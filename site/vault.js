/* Dependency-free 3D WebGL point graph and orbit animation. No external GPU assets. */
(function () {
  'use strict';
  const canvas=document.getElementById('vault-canvas'),host=canvas.parentElement;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let gl,program,buffer,position,kind,uniforms,raf=0,visible=true,lost=false,t=0,last=0,dpr=1;
  let pointer=[0,0],smooth=[0,0],theme=0;
  const vertices=[];
  const add=(p,k)=>vertices.push(p[0],p[1],p[2],k);
  const point=(theta,phi,r)=>[r*Math.sin(phi)*Math.cos(theta),r*Math.cos(phi),r*Math.sin(phi)*Math.sin(theta)];
  // Three geodesic-like longitude/latitude meshes and a luminous orbital system.
  for(let j=1;j<12;j++){
    const phi=Math.PI*j/12;
    for(let i=0;i<48;i++){add(point(i*Math.PI/24,phi,1),0);add(point((i+1)*Math.PI/24,phi,1),0);}
  }
  for(let j=0;j<16;j++){
    const theta=j*Math.PI/8;
    for(let i=0;i<24;i++){add(point(theta,i*Math.PI/24,1),0);add(point(theta,(i+1)*Math.PI/24,1),0);}
  }
  function ring(a,b,r){
    return i=>{const q=i*Math.PI/96,x=Math.cos(q)*r,z=Math.sin(q)*r;return [x*Math.cos(a)-z*Math.sin(a)*Math.sin(b),z*Math.cos(b),x*Math.sin(a)+z*Math.cos(a)*Math.sin(b)];};
  }
  const orbits=[ring(0,.45,1.5),ring(1.2,1.0,1.62),ring(2.6,.34,1.74)];
  for(const p of orbits)for(let i=0;i<192;i++){add(p(i),1);add(p(i+1),1);}
  const lines=vertices.length/4;
  const count=100;
  for(let i=0;i<count;i++){
    const phi=Math.acos(1-2*(i+.5)/count),theta=Math.PI*(3-Math.sqrt(5))*i;
    add(point(theta,phi,1.015),2);
  }
  for(const orbit of orbits)for(let i=0;i<8;i++)add(orbit(i*24),3);
  for(let i=0;i<42;i++){
    const phi=Math.acos(1-2*(i+.5)/42),theta=Math.PI*(3-Math.sqrt(5))*i;
    add(point(theta,phi,1.85+(i%4)*.14),4);
  }
  const points=vertices.length/4-lines;
  const vs=`
  precision mediump float;
  attribute vec3 aPos;
  attribute float aKind;
  uniform float uTime,uAspect,uDpr;
  uniform vec2 uPointer;
  varying float vKind,vDepth;
  mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
  mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
  void main(){
    vec3 p=ry(uTime*.22+uPointer.x*.32)*rx(.32+uPointer.y*.22)*aPos;
    if(aKind>3.5)p=ry(-uTime*.10)*p;
    float depth=4.8-p.z,scale=2.35/depth;
    gl_Position=vec4(p.x*scale/uAspect,p.y*scale,0.,1.);
    gl_PointSize=clamp((aKind>3.5?2.2:aKind>2.5?10.:4.6)*uDpr*scale,1.,22.);
    vDepth=clamp((p.z+2.2)/4.4,0.,1.);
    vKind=aKind;
  }`;
  const fs=`
  precision mediump float;
  uniform float uTheme,uPoints;
  varying float vKind,vDepth;
  void main(){
    vec3 mint=mix(vec3(.24,.90,.70),vec3(.02,.50,.37),uTheme);
    vec3 blue=mix(vec3(.33,.62,1.),vec3(.13,.34,.72),uTheme);
    vec3 c=mix(mint,blue,smoothstep(.1,.9,vDepth));
    float a=(.13+.51*vDepth);
    if(vKind<.5)a*=.72;
    if(vKind>.5&&vKind<1.5)a*=.70;
    if(uPoints>.5){
      float d=length(gl_PointCoord-.5)*2.;
      if(d>1.)discard;
      float core=1.-smoothstep(.06,.85,d);
      float halo=exp(-d*d*4.);
      a=(core*.78+halo*.25)*(.5+.5*vDepth);
      if(vKind>3.5)a*=.42;
      if(vKind>2.5&&vKind<3.5)c=mix(c,vec3(.95),uTheme<.5?.48:.05);
    }
    gl_FragColor=vec4(c,clamp(a,0.,1.));
  }`;
  function shader(type,source){let s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);throw new Error('Shader compilation failed');}return s;}
  function setup(){
    gl=canvas.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power',premultipliedAlpha:false});
    if(!gl)return false;
    let vert=shader(gl.VERTEX_SHADER,vs),frag=shader(gl.FRAGMENT_SHADER,fs);
    program=gl.createProgram();gl.attachShader(program,vert);gl.attachShader(program,frag);gl.linkProgram(program);gl.deleteShader(vert);gl.deleteShader(frag);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))return false;
    gl.useProgram(program);buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
    position=gl.getAttribLocation(program,'aPos');kind=gl.getAttribLocation(program,'aKind');
    gl.enableVertexAttribArray(position);gl.vertexAttribPointer(position,3,gl.FLOAT,false,16,0);gl.enableVertexAttribArray(kind);gl.vertexAttribPointer(kind,1,gl.FLOAT,false,16,12);
    uniforms={};for(const u of ['uTime','uAspect','uDpr','uTheme','uPointer','uPoints'])uniforms[u]=gl.getUniformLocation(program,u);
    gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
    host.classList.add('webgl-ready');return true;
  }
  function resize(){
    const box=host.getBoundingClientRect();dpr=Math.min(window.devicePixelRatio||1,1.6);
    const w=Math.max(1,Math.round(box.width*dpr)),h=Math.max(1,Math.round(box.height*dpr));
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
    gl.viewport(0,0,w,h);
  }
  function draw(){
    if(lost||!gl||!program)return;
    gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(uniforms.uTime,t);gl.uniform1f(uniforms.uAspect,canvas.width/canvas.height);gl.uniform1f(uniforms.uDpr,dpr);gl.uniform1f(uniforms.uTheme,theme);
    gl.uniform2f(uniforms.uPointer,smooth[0],smooth[1]);gl.uniform1f(uniforms.uPoints,0);gl.drawArrays(gl.LINES,0,lines);gl.uniform1f(uniforms.uPoints,1);gl.drawArrays(gl.POINTS,lines,points);
  }
  function frame(now){
    raf=0;if(!visible||document.hidden||motion.matches||lost)return;
    t+=Math.min((now-last)/1000||0,.06);last=now;
    smooth=smooth.map((v,i)=>v+(pointer[i]-v)*.045);draw();raf=requestAnimationFrame(frame);
  }
  function sync(){if(raf)cancelAnimationFrame(raf);raf=0;if(lost)return;draw();if(visible&&!document.hidden&&!motion.matches){last=performance.now();raf=requestAnimationFrame(frame);}}
  function updateTheme(){theme=document.documentElement.dataset.theme==='light'?1:0;draw();}
  try{if(!setup())return;}catch(_){return;}
  resize();updateTheme();sync();
  const ro=new ResizeObserver(()=>{if(!lost){resize();draw();}});ro.observe(host);
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{rootMargin:'40px'}).observe(host);
  document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);
  window.addEventListener('skillvault-theme',updateTheme);
  host.addEventListener('pointermove',e=>{if(motion.matches||e.pointerType==='touch')return;const rect=host.getBoundingClientRect();pointer=[(e.clientX-rect.left)/rect.width*2-1,(e.clientY-rect.top)/rect.height*2-1];});
  host.addEventListener('pointerleave',()=>{pointer=[0,0];});
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;sync();host.classList.remove('webgl-ready');});
  canvas.addEventListener('webglcontextrestored',()=>{try{lost=!setup();if(!lost){resize();sync();}}catch(_){lost=true;}});
})();
