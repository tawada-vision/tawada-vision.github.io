(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,65254,e=>{"use strict";var r=e.i(43476),t=e.i(71645),a=e.i(9754);let n="sent-messages";function s(){try{let e=JSON.parse(localStorage.getItem(n)??"[]");if(!Array.isArray(e))return[];return e.filter(e=>"number"==typeof e?.at&&"string"==typeof e?.print&&e.at<=Date.now()&&Date.now()-e.at<864e5)}catch{return[]}}async function o(e){return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(e))),e=>e.toString(16).padStart(2,"0")).join("")}let i={name:{en:"Your name",fr:"Votre nom",ar:"اسمكم"},email:{en:"Email",fr:"E-mail",ar:"البريد الإلكتروني"},topic:{en:"What is it about?",fr:"Objet du message",ar:"ما موضوع الرسالة؟"},message:{en:"Message",fr:"Message",ar:"الرسالة"},hint:{en:"For a booking, tell us the date, the city and the kind of event.",fr:"Pour un concert, indiquez la date, la ville et le type d'événement.",ar:"للحجز، اذكروا التاريخ والمدينة ونوع التظاهرة."},send:{en:"Send message",fr:"Envoyer le message",ar:"أرسل الرسالة"},sending:{en:"Sending…",fr:"Envoi en cours…",ar:"جار الإرسال…"},sent:{en:"Thank you. Your message has been sent.",fr:"Merci. Votre message a bien été envoyé.",ar:"شكرا لكم. تم إرسال رسالتكم."},mail:{en:"Your email app should now be open with the message ready to send. If it isn't, write to us at",fr:"Votre messagerie devrait s'ouvrir avec le message prêt à partir. Sinon, écrivez-nous à",ar:"من المفترض أن يكون تطبيق البريد قد فُتح والرسالة جاهزة للإرسال. إن لم يحدث ذلك فراسلونا على"},copied:{en:"Your message is copied. Open our Instagram chat and paste it there:",fr:"Votre message est copié. Ouvrez notre conversation Instagram et collez-le :",ar:"تم نسخ رسالتكم. افتحوا المحادثة على إنستغرام وألصقوها هناك:"},manual:{en:"Please send us this message on Instagram:",fr:"Envoyez-nous ce message sur Instagram :",ar:"المرجو إرسال هذه الرسالة إلينا على إنستغرام:"},prepare:{en:"Copy message for Instagram",fr:"Copier le message pour Instagram",ar:"انسخ الرسالة لإنستغرام"},wait:{en:"Thank you, we already have a message from you. To send another one, please wait",fr:"Merci, nous avons déjà reçu un message de votre part. Pour en envoyer un autre, patientez",ar:"شكرا، توصلنا برسالة منكم. لإرسال رسالة أخرى، مدة الانتظار:"},busy:{en:"Many messages are arriving right now. Your text is still here. Please try again in",fr:"Beaucoup de messages arrivent en ce moment. Votre texte est conservé. Réessayez dans",ar:"تصلنا رسائل كثيرة الآن. نص رسالتكم محفوظ هنا. حاولوا مجددا، مدة الانتظار:"},twice:{en:"You have already sent this message. There is no need to send it again.",fr:"Vous avez déjà envoyé ce message. Inutile de le renvoyer.",ar:"سبق أن أرسلتم هذه الرسالة، ولا حاجة لإرسالها مرة أخرى."},error:{en:"The message was not sent. Please try again, or write to us:",fr:"Le message n'est pas parti. Réessayez ou écrivez-nous :",ar:"لم تُرسل الرسالة. حاولوا مجددا أو راسلونا:"}},c=[{en:"Booking a concert",fr:"Réserver un concert",ar:"حجز حفل"},{en:"Partnership or residency",fr:"Partenariat ou résidence",ar:"شراكة أو إقامة فنية"},{en:"Press",fr:"Presse",ar:"الصحافة"},{en:"A story or correction to share",fr:"Une histoire ou une correction à partager",ar:"حكاية أو تصحيح"}],u=a.f.formLimits;e.s(["ContactForm",0,function({lang:e}){let[l,m]=(0,t.useState)("idle"),[f,d]=(0,t.useState)(0),p=(0,t.useRef)(!1);async function h(e){e.preventDefault();let r=e.currentTarget,t=new FormData(r);for(let e of["name","email","message"]){let a=r.elements.namedItem(e);a.value=a.value.trim(),t.set(e,a.value)}if(r.reportValidity()){if(!a.f.formEndpoint){let e=e=>String(t.get(e)??""),r=`${e("message")}

${e("name")}
${e("email")}`;return a.f.email?(window.location.href=`mailto:${a.f.email}?subject=${encodeURIComponent(e("topic"))}&body=${encodeURIComponent(r)}`,void m("mail")):void await navigator.clipboard.writeText(`${e("topic")}

${r}`).then(()=>m("copied"),()=>m("manual"))}if(!p.current){p.current=!0;try{await v(r,t)}finally{p.current=!1}}}}async function v(e,r){let t=await o(["email","topic","message"].map(e=>r.get(e)).join("\n")),i=function(e,r){let t=s();if(t.some(r=>r.print===e))return{reason:"twice",seconds:0};let a=e=>Math.max(0,Math.ceil((e-Date.now())/1e3)),n=t.at(-1),o=Math.max(n?a(n.at+1e3*r.waitSeconds):0,t.length>=r.perDay?a(t[t.length-r.perDay].at+864e5):0);return o?{reason:"wait",seconds:o}:null}(t,u);if(i){d(i.seconds),m(i.reason);return}m("sending");try{let o=await fetch(a.f.formEndpoint,{method:"POST",body:r,headers:{Accept:"application/json"},signal:AbortSignal.timeout(1e3*u.timeoutSeconds)});if(429===o.status){d(Number(o.headers.get("Retry-After"))||u.waitSeconds),m("busy");return}if(!o.ok)throw Error(String(o.status));try{localStorage.setItem(n,JSON.stringify([...s(),{at:Date.now(),print:t}]))}catch{}e.reset(),m("sent")}catch{m("error")}}return(0,r.jsxs)("form",{onSubmit:h,className:"grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2",children:[(0,r.jsxs)("label",{className:"block font-bold",children:[i.name[e],(0,r.jsx)("input",{className:"field mt-1 font-normal",name:"name",autoComplete:"name",maxLength:u.name,required:!0})]}),(0,r.jsxs)("label",{className:"block font-bold",children:[i.email[e],(0,r.jsx)("input",{className:"field mt-1 font-normal",name:"email",type:"email",inputMode:"email",autoComplete:"email",autoCapitalize:"none",spellCheck:!1,dir:"ltr",maxLength:u.email,required:!0})]}),(0,r.jsxs)("label",{className:"block font-bold sm:col-span-2",children:[i.topic[e],(0,r.jsx)("select",{className:"field mt-1 font-normal",name:"topic",children:c.map(t=>(0,r.jsx)("option",{children:t[e]},t.en))})]}),(0,r.jsxs)("div",{className:"sm:col-span-2",children:[(0,r.jsx)("label",{htmlFor:"message",className:"font-bold",children:i.message[e]}),(0,r.jsx)("p",{id:"message-hint",className:"text-base",children:i.hint[e]}),(0,r.jsx)("textarea",{id:"message","aria-describedby":"message-hint",className:"field mt-1",name:"message",rows:6,maxLength:u.message,required:!0})]}),a.f.formEndpoint&&(0,r.jsx)("input",{name:"_gotcha",type:"text",tabIndex:-1,autoComplete:"off","aria-hidden":!0,className:"hidden"}),(0,r.jsxs)("div",{className:"sm:col-span-2",children:[(0,r.jsx)("button",{type:"submit",disabled:"sending"===l,className:"btn btn-rose max-md:w-full",children:i["sending"===l?"sending":a.f.email||a.f.formEndpoint?"send":"prepare"][e]}),(0,r.jsxs)("p",{role:"status",className:"mt-4 min-h-7 font-bold",children:[("sent"===l||"twice"===l)&&i[l][e],("wait"===l||"busy"===l)&&`${i[l][e]} ${function(e,r){let[t,a]=e<90?[e,"second"]:e<5400?[e/60,"minute"]:[e/3600,"hour"];return new Intl.NumberFormat("ar"===r?"ar-MA":r,{style:"unit",unit:a,unitDisplay:"long"}).format(Math.ceil(t))}(f,e)}.`,("mail"===l||"copied"===l||"manual"===l||"error"===l)&&(0,r.jsxs)(r.Fragment,{children:[i[l][e]," ",a.f.email?(0,r.jsx)("a",{className:"link",href:`mailto:${a.f.email}`,children:a.f.email}):(0,r.jsx)("a",{className:"link",href:a.f.instagramDm,target:"_blank",rel:"noreferrer",children:"Instagram"})]})]})]})]})}],65254)},38232,e=>{"use strict";var r=e.i(43476),t=e.i(28523),a=e.i(21357),n=e.i(71645);let s=`// "Waves" - made with the 21st.dev Shader Builder
// Packed WebGL1 uniforms (the shader exposes readable u_* aliases as macros):
//   u_colors[8] (first 4 used)
//   vec3(0.086, 0.043, 0.043)
//   vec3(0.761, 0.251, 0.165)
//   vec3(0.957, 0.616, 0.216)
//   vec3(1.000, 0.910, 0.761)
//   u_scene = vec4(canvas width, canvas height, seconds * 0.57, 4.0)
//   u_shape = vec4(1.26, 0.35, 0.28, 0.00)
//   u_surface = vec4(1.82, 1.00, 0.00, 1.00)
//   u_finish = vec4(0.00, 0.00, 0.000, 0.04)
//   u_transform = vec4(1.0, 0.00, 0.00, 0.0)
//   u_space = vec4(0.00, 0.00, pointer x, pointer y)
//   u_cursor = vec4(presence, 4.0, 1.00, 0.19)

#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec3 u_colors[8];
// Seven packed vectors + eight colour vectors = 15 fragment uniform vectors,
// one below WebGL1's guaranteed minimum. Macros preserve the public u_* API.
uniform vec4 u_scene;      // resolution.xy, time, colour count
uniform vec4 u_shape;      // scale, intensity, paramA, warp
uniform vec4 u_surface;    // detail, contrast, brightness, saturation
uniform vec4 u_finish;     // hue, vignette, blur, grain
uniform vec4 u_transform;  // seed, rotation, drift, OKLab toggle
uniform vec4 u_space;      // offset.xy, pointer.xy
uniform vec4 u_cursor;

#define u_resolution u_scene.xy
#define u_time u_scene.z
#define u_colorCount u_scene.w
#define u_scale u_shape.x
#define u_intensity u_shape.y
#define u_paramA u_shape.z
#define u_warp u_shape.w
#define u_detail u_surface.x
#define u_contrast u_surface.y
#define u_brightness u_surface.z
#define u_saturation u_surface.w
#define u_hue u_finish.x
#define u_vignette u_finish.y
#define u_blur u_finish.z
#define u_grain u_finish.w
#ifdef GL_FRAGMENT_PRECISION_HIGH
#define u_seed u_transform.x
#else
// Keep hash inputs inside mediump's guaranteed +/-2^14 range.
#define u_seed mod(u_transform.x, 31.0)
#endif
#define u_rotate u_transform.y
#define u_drift u_transform.z
#define u_oklab u_transform.w
#define u_offset u_space.xy
#define u_mouse u_space.zw
#define u_cursorPresence u_cursor.x
#define u_cursorEffect u_cursor.y
#define u_cursorStrength u_cursor.z
#define u_cursorRadius u_cursor.w

float hash21(vec2 p) {
#ifndef GL_FRAGMENT_PRECISION_HIGH
  p = mod(p, 31.0);
#endif
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

// Even, un-structured white noise for film grain (Dave Hoskins hash12). The
// multiply hash above is fine for value noise but shows a faint axis-aligned
// mesh at integer fragment coords, which reads as a net over flat areas.
float grainHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash22(vec2 p) {
#ifndef GL_FRAGMENT_PRECISION_HIGH
  p = mod(p, 31.0);
#endif
  float n = sin(dot(p, vec2(41.0, 289.0)));
  return fract(vec2(15731.743, 7892.321) * n);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(17.0, 9.2);
    a *= 0.5;
  }
  return v;
}

// --- OKLab colour mixing (perceptual), gated by u_oklab -----------------------
vec3 srgbToLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)),
    step(0.04045, c));
}
vec3 linearToSrgb(vec3 c) {
  // max() guards the sRGB branch: out-of-gamut OKLab interpolations can send a
  // channel negative, and pow(negative, ...) is NaN which mix()/step() would
  // then propagate. The linear branch clips such channels to 0 downstream.
  return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055,
    step(0.0031308, c));
}
vec3 linToOklab(vec3 c) {
  float l = 0.4122214708 * c.r + 0.5363325363 * c.g + 0.0514459929 * c.b;
  float m = 0.2119034982 * c.r + 0.6806995451 * c.g + 0.1073969566 * c.b;
  float s = 0.0883024619 * c.r + 0.2817188376 * c.g + 0.6299787005 * c.b;
  l = pow(max(l, 0.0), 1.0 / 3.0);
  m = pow(max(m, 0.0), 1.0 / 3.0);
  s = pow(max(s, 0.0), 1.0 / 3.0);
  return vec3(
    0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s);
}
vec3 oklabToLin(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s);
}
vec3 mixColour(vec3 a, vec3 b, float t) {
  if (u_oklab > 0.5) {
    vec3 la = linToOklab(srgbToLinear(a));
    vec3 lb = linToOklab(srgbToLinear(b));
    return clamp(linearToSrgb(oklabToLin(mix(la, lb, t))), 0.0, 1.0);
  }
  return mix(a, b, t);
}

// Mix through the recipe colours; x is clamped to 0..1. WebGL1 forbids
// dynamic uniform indexing in fragment shaders, hence the constant loop.
vec3 palette(float x) {
  float n = max(u_colorCount - 1.0, 1.0);
  float f = clamp(x, 0.0, 1.0) * n;
  vec3 col = u_colors[0];
  for (int i = 0; i < 7; i++) {
    if (float(i) < n)
      col = mixColour(col, u_colors[i + 1],
        smoothstep(0.0, 1.0, clamp(f - float(i), 0.0, 1.0)));
  }
  return col;
}

vec3 hueRotate(vec3 col, float a) {
  const mat3 toYIQ = mat3(0.299, 0.596, 0.211,
                          0.587, -0.274, -0.523,
                          0.114, -0.322, 0.312);
  const mat3 toRGB = mat3(1.0, 1.0, 1.0,
                          0.956, -0.272, -1.106,
                          0.621, -0.647, 1.703);
  vec3 yiq = toYIQ * col;
  float ca = cos(a), sa = sin(a);
  yiq = vec3(yiq.x, yiq.y * ca - yiq.z * sa, yiq.y * sa + yiq.z * ca);
  return toRGB * yiq;
}

vec3 shade(vec2 uv, vec2 p, float t) {
  float y = uv.y
    + sin(uv.x * (3.0 + u_intensity * 9.0) + t * 0.8) * 0.08
    + (fbm(p * 2.0 + t * 0.1) - 0.5) * u_intensity * 0.6;
  return palette(y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  vec2 screenUv = uv;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution.xy)
    / min(u_resolution.x, u_resolution.y);
  float cursorMask = 0.0;

  // Cursor modes 1-3 are local distortions. Push shifts the same screen-space
  // coordinates before field transforms, so Zoom/Rotate don't change its feel.
  if (u_cursorPresence > 0.001) {
    // u_mouse is normalized to -1..1 in canvas space. Convert it to the same
    // aspect-corrected screen space as p so effects stay under the cursor.
    vec2 cursor = (0.5 * u_mouse * u_resolution.xy)
      / min(u_resolution.x, u_resolution.y);
    vec2 cursorDelta = p - cursor;
    if (u_cursorEffect < 0.5) {
      p += cursor * u_cursorPresence * u_cursorStrength * 0.55;
    } else {
      float cursorDistance = length(cursorDelta);
      vec2 cursorDirection = cursorDelta / max(cursorDistance, 0.0001);
      cursorMask = u_cursorPresence
        * (1.0 - smoothstep(0.0, u_cursorRadius, cursorDistance));
      if (u_cursorEffect < 1.5) {
        p -= cursorDirection * cursorMask * u_cursorStrength * 0.24;
      } else if (u_cursorEffect < 2.5) {
        float cursorAngle = cursorMask * u_cursorStrength * 2.2;
        float cc = cos(cursorAngle), cs = sin(cursorAngle);
        p = cursor + mat2(cc, -cs, cs, cc) * cursorDelta;
      } else if (u_cursorEffect < 3.5) {
        float ripple = sin(
          cursorDistance / max(u_cursorRadius, 0.001) * 18.0 - u_time * 5.0);
        p -= cursorDirection * ripple * cursorMask * u_cursorStrength * 0.07;
      }
    }
  }

  // Keep presets that read uv (rather than p) in the same warped space.
  uv = p * min(u_resolution.x, u_resolution.y) / u_resolution.xy + 0.5;
  p *= u_scale;
  // Field transform: rotate, pan, pointer push, slow drift.
  if (abs(u_rotate) > 0.0001) {
    float cr = cos(u_rotate), sr = sin(u_rotate);
    p = mat2(cr, -sr, sr, cr) * p;
  }
  p += u_offset;
  if (u_drift > 0.0001)
    p += u_drift * vec2(sin(u_time * 0.31), cos(u_time * 0.23));
  // Organic domain warp.
  if (u_warp > 0.0) {
    p += u_warp * (vec2(
      fbm(p * u_detail + u_seed),
      fbm(p * u_detail + vec2(5.2, 1.3))) - 0.5);
  }
  // Shade, with an optional soft 5-tap blur.
  vec3 col;
  if (u_blur > 0.0) {
    float e = u_blur;
    float pe = e * u_scale;
    vec2 uvE = vec2(e) * min(u_resolution.x, u_resolution.y) / u_resolution.xy;
    col  = shade(uv, p, u_time) * 0.36;
    col += shade(uv + vec2(uvE.x, 0.0), p + vec2(pe, 0.0), u_time) * 0.16;
    col += shade(uv - vec2(uvE.x, 0.0), p - vec2(pe, 0.0), u_time) * 0.16;
    col += shade(uv + vec2(0.0, uvE.y), p + vec2(0.0, pe), u_time) * 0.16;
    col += shade(uv - vec2(0.0, uvE.y), p - vec2(0.0, pe), u_time) * 0.16;
  } else {
    col = shade(uv, p, u_time);
  }
  // Post: contrast, saturation, hue, brightness, vignette, grain.
  if (abs(u_contrast - 1.0) > 0.0001)
    col = (col - 0.5) * u_contrast + 0.5;
  if (abs(u_saturation - 1.0) > 0.0001) {
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    col = mix(vec3(luma), col, u_saturation);
  }
  if (abs(u_hue) > 0.0001)
    col = hueRotate(col, u_hue);
  if (abs(u_brightness) > 0.0001)
    col += u_brightness;
  if (u_vignette > 0.0001) {
    float vd = length(screenUv - 0.5) * 1.41421356;
    col *= 1.0 - u_vignette * smoothstep(0.35, 1.0, vd);
  }
  if (u_cursorPresence > 0.001 && u_cursorEffect > 3.5)
    col += (vec3(0.18) + col * 0.12) * cursorMask * u_cursorStrength;
  if (u_grain > 0.0001)
    col += (grainHash(
      gl_FragCoord.xy + vec2(u_seed * 17.0, u_seed * 31.0)) - 0.5) * u_grain;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`,o={u_shape:[1.26,.35,.28,0],u_surface:[1.82,1,0,1],u_finish:[0,0,0,.04],u_transform:[1,0,0,0]},i=[.086,.043,.043,.761,.251,.165,.957,.616,.216,1,.91,.761];e.s(["Waves",0,function({stop:e,start:c}){let u=(0,n.useRef)(null),[l,m]=(0,n.useState)(!0),f=(0,n.useRef)(!0),d=(0,n.useRef)(()=>{});return(0,n.useEffect)(()=>{let e=u.current,r=e?.parentElement,t=e?.getContext("webgl",{alpha:!1,antialias:!1,powerPreference:"low-power"});if(!e||!r||!t)return;let a=t.createProgram(),n=[[t.VERTEX_SHADER,"attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }"],[t.FRAGMENT_SHADER,s]].map(([e,r])=>{let n=t.createShader(e);return t.shaderSource(n,r),t.compileShader(n),t.attachShader(a,n),n});if(t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS))return;t.useProgram(a);let c=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,c),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let l=t.getAttribLocation(a,"p");t.enableVertexAttribArray(l),t.vertexAttribPointer(l,2,t.FLOAT,!1,0,0);let m=e=>t.getUniformLocation(a,e),p=new Float32Array(24);for(let[e,r]of(p.set(i),t.uniform3fv(m("u_colors[0]"),p),Object.entries(o)))t.uniform4fv(m(e),r);let h=m("u_scene"),v=m("u_space"),g=m("u_cursor"),_=0,b=0,y=0,x=!1,w=0,E=0,S=0,A=0,R=r=>{let a=b?Math.min((r-b)/1e3,.1):0;b=r,f.current&&(y+=a),w+=(E-w)*Math.min(1,6*a),t.uniform4f(h,e.width,e.height,.57*y,4),t.uniform4f(v,0,0,S,A),t.uniform4f(g,w,4,1,.19),t.drawArrays(t.TRIANGLES,0,3);let n=f.current||Math.abs(E-w)>.01;(_=x&&!document.hidden&&n?requestAnimationFrame(R):0)||(b=0)},T=()=>{_||!x||document.hidden||(_=requestAnimationFrame(R))};d.current=T;let I=new ResizeObserver(()=>{let r=Math.min(devicePixelRatio,innerWidth<768?1.5:2);e.width=Math.max(1,Math.round(e.clientWidth*r)),e.height=Math.max(1,Math.round(e.clientHeight*r)),t.viewport(0,0,e.width,e.height),T()});I.observe(e);let N=new IntersectionObserver(([e])=>{x=e.isIntersecting,T()});N.observe(e);let P=r=>{if("touch"===r.pointerType)return;let t=e.getBoundingClientRect();S=(r.clientX-t.left)/t.width*2-1,A=1-(r.clientY-t.top)/t.height*2,E=1,T()},j=()=>{E=0,T()};return r.addEventListener("pointermove",P),r.addEventListener("pointerleave",j),document.addEventListener("visibilitychange",T),()=>{cancelAnimationFrame(_),d.current=()=>{},I.disconnect(),N.disconnect(),r.removeEventListener("pointermove",P),r.removeEventListener("pointerleave",j),document.removeEventListener("visibilitychange",T),n.forEach(e=>t.deleteShader(e)),t.deleteBuffer(c),t.deleteProgram(a)}},[]),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("canvas",{ref:u,"aria-hidden":!0,className:"waves"}),(0,r.jsx)("button",{type:"button","aria-label":l?e:c,onClick:()=>{f.current=!l,m(!l),d.current()},className:"round absolute end-5 top-5 md:top-8 bg-shade/70 text-cream md:end-8",children:l?(0,r.jsx)(t.f,{"aria-hidden":!0,size:18,fill:"currentColor"}):(0,r.jsx)(a.f,{"aria-hidden":!0,size:18,fill:"currentColor"})})]})}],38232)}]);