import{t as e}from"./rolldown-runtime.Bi-D_2cA.mjs";import{A as t,C as n,b as r,j as i,l as a,o,p as s,s as c,w as l}from"./react.Dxe_2v0O.mjs";import{a as u,r as d,t as f,x as p}from"./motion.DYjC_Hbv.mjs";import{B as m,H as h,R as g,T as _,U as v,V as y,W as b,a as x,b as S,d as C,m as w,n as T,q as E,t as D}from"./framer.21YA_NsM.mjs";function O(e){return/*#__PURE__*/ o(`iframe`,{title:`Try the Look — Runway`,srcDoc:k,style:{width:`100%`,height:`100vh`,border:0,display:`block`,background:`#fff`,...e.style},allow:`fullscreen`})}var k;function A(){return(A=e((()=>{c(),k=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#ffffff"><title>Try the Look — Runway</title><meta name="description" content="Six looks, styled head to toe. Explore the runway, isolate a look, and tap a pin to see the piece."><style>@font-face{font-family:Inter;src:url('https://reel-ref-try-the-look.vercel.app/assets/inter-600.woff2') format('woff2');font-weight:600;font-style:normal;font-display:swap}
:root{--font-body--family:Helvetica,Arial,sans-serif;--font-body--weight:400;--font-heading--family:Helvetica,Arial,sans-serif;--font-heading--weight:400;--color-primary-button-background:#151413;--color-primary-button-text:#fff;--style-border-radius-buttons-primary:0px;color-scheme:light}
.site-header nav{font-family:Inter,Helvetica,Arial,sans-serif}
*{box-sizing:border-box}html,body{margin:0;padding:0;max-width:100%;font-family:Helvetica,Arial,sans-serif;color:#151413;background:#fff}body{overflow-x:hidden}button,input,select{font:inherit}button,a{-webkit-tap-highlight-color:transparent}a{color:inherit;text-decoration:none}button{color:inherit}button:focus-visible,a:focus-visible{outline:2px solid #151413;outline-offset:4px}[hidden]{display:none!important}.site-header{height:88px;padding:0 40px;display:flex;align-items:center;gap:32px;border-bottom:1px solid #e4e4e4;background:#fff;position:relative;z-index:50}.brand{display:inline-flex;margin-right:auto;align-items:center}.brand img{display:block;width:68px;height:24px;object-fit:contain}.site-header nav{display:flex;align-items:center;gap:28px;font-size:14px;font-weight:600}.site-header nav a{padding:12px 0}.site-header nav a:hover{text-decoration:underline;text-underline-offset:4px}#open-bag{display:flex;align-items:center;gap:5px;background:none;border:0;min-width:44px;min-height:44px;cursor:pointer}#open-bag span{font-size:10px}img[data-model-image]{opacity:0}img[data-model-image].is-decoded{opacity:1}dialog{border:1px solid #d9d9d9;background:#fff;color:#151413;padding:24px;width:min(560px,calc(100vw - 32px));max-height:85dvh;overflow:auto}dialog::backdrop{background:#0005;backdrop-filter:blur(4px)}.bag-heading{display:flex;align-items:center;justify-content:space-between;gap:20px}.bag-heading h2{font-weight:400;font-size:25px;margin:0}.bag-heading button{background:none;border:0;font-size:28px;cursor:pointer;width:44px;height:44px}.bag-note{font-size:12px;color:#666;line-height:1.5}.bag-row{display:grid;grid-template-columns:60px 1fr auto;gap:18px;align-items:center;padding:18px 0;border-bottom:1px solid #ddd}.bag-row img{width:60px;height:80px;object-fit:contain}.bag-row h3{font-size:14px;font-weight:400;margin:0 0 8px}.bag-row p,.bag-row a{font-size:12px;margin:6px 0}.bag-row a{text-decoration:underline;text-underline-offset:3px}.bag-row button{background:none;border:0;font-size:20px;padding:12px;cursor:pointer}#bag-total{text-align:right;font-size:15px;padding:12px 0}#export-bag{background:#151413;color:#fff;border:0;padding:16px 20px;width:100%;cursor:pointer}#export-bag:disabled{opacity:.4;cursor:default}#bag-status{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#151413;color:#fff;padding:12px 20px;font-size:12px;z-index:2147483002;opacity:0;pointer-events:none;transition:opacity .25s}#bag-status.is-on{opacity:1}
@media(max-width:749px){.site-header{height:68px;padding:0 20px;gap:18px}.brand img{width:48px;height:17px}.site-header nav{gap:14px;font-size:11px}.site-header nav a:nth-child(2),.site-header nav a:nth-child(3){display:none}.site-header nav a{padding:15px 0}.site-header #open-bag{margin-left:8px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important}#bag-status{transition:none}}


  runway-section{
    --rw-h:var(--rw-h-d);--rw-sub:var(--rw-sub-d);--rw-eyebrow:var(--rw-eyebrow-d);--rw-label:var(--rw-label-d);--rw-chip:var(--rw-chip-d);--rw-ph:var(--rw-ph-d);--rw-pt-size:var(--rw-pt-size-d);--rw-price:var(--rw-price-d);--rw-opt:var(--rw-opt-d);--rw-total:var(--rw-total-d);--rw-thumb:var(--rw-thumb-d);--rw-model-h:560px;--rw-panel-pad:var(--rw-panel-pad-d);
    --rw-stage:var(--rw-c-stage,#ECEAE6);
    --rw-panel:var(--rw-c-panel,var(--color-background,#FAF9F7));
    --rw-text:var(--rw-c-text,var(--color-foreground,#151413));
    --rw-head:var(--rw-c-text,var(--color-foreground-heading,var(--color-foreground,#151413)));
    --rw-muted:var(--rw-c-muted,color-mix(in srgb,var(--rw-text) 62%,transparent));
    --rw-accent:var(--rw-c-accent,var(--color-primary-button-background,#7A2230));
    --rw-on-accent:var(--rw-c-on-accent,var(--color-primary-button-text,#fff));
    --rw-line:var(--rw-c-line,var(--color-border,color-mix(in srgb,var(--rw-text) 12%,transparent)));
    --rw-btn-bg:var(--color-primary-button-background,var(--rw-text));
    --rw-btn-fg:var(--color-primary-button-text,var(--rw-panel));
    --rw-btn-radius:var(--style-border-radius-buttons-primary,999px);
    display:block;position:relative;color:var(--rw-text);background:var(--rw-panel);
    font-family:var(--font-body--family,inherit);font-weight:var(--font-body--weight,400);
    -webkit-font-smoothing:antialiased
  }
  runway-section *,runway-section *::before,runway-section *::after{box-sizing:border-box}
  .rw__sticky{height:100vh;height:100svh;height:var(--rw-frame-h,100svh);display:flex;flex-direction:column}
  .rw__grid{flex:1 1 auto;min-height:0;width:100%;grid-template-rows:minmax(0,1fr);display:grid;grid-template-columns:minmax(0,1fr) var(--rw-panel-w);max-width:var(--rw-max);margin-inline:auto}
  .rw__left{position:relative;display:flex;flex-direction:column;min-width:0;background:var(--rw-stage);overflow:hidden}
  .rw__head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;padding:44px 56px 0;position:relative;z-index:5}
  .rw__intro{display:flex;flex-direction:column;gap:12px;min-width:0;max-width:640px}
  .rw__eyebrow{margin:0;font-size:var(--rw-eyebrow);letter-spacing:.2em;text-transform:uppercase;color:var(--rw-muted)}
  .rw__title{margin:0;font-family:var(--rw-hf);font-weight:var(--rw-hw);font-size:var(--rw-h);line-height:1;letter-spacing:-.02em;color:var(--rw-head)}
  .rw__title em{font-style:italic}
  .rw__sub{margin:0;font-size:var(--rw-sub);line-height:1.55;color:var(--rw-muted);max-width:46ch}
  .rw__meta{display:flex;flex-direction:column;align-items:flex-end;gap:10px;padding-bottom:4px;flex-shrink:0}
  .rw__count{font-size:var(--rw-label);letter-spacing:.16em;text-transform:uppercase;color:var(--rw-muted);font-variant-numeric:tabular-nums}
  .rw__count b{font-weight:inherit;color:var(--rw-text)}
  .rw__chip{display:inline-flex;align-items:center;gap:10px;font-size:var(--rw-chip);color:var(--rw-head);font-family:var(--rw-hf);font-weight:var(--rw-hw);white-space:nowrap;overflow:hidden}
  .rw__chip-line{width:28px;height:1px;background:var(--rw-accent);flex-shrink:0}
  .rw__chip-name{display:inline-block;font-style:italic;transition:opacity .3s ease,transform .6s cubic-bezier(.2,1.3,.3,1),filter .3s ease}
  .rw__chip-name.is-swap{opacity:0;transform:translateY(10px);filter:blur(4px)}

  /* stage */
  .rw__stage{position:relative;flex:1 1 auto;min-height:0;touch-action:pan-y;user-select:none;-webkit-user-select:none;cursor:grab;outline:none;overflow:hidden}
  .rw__stage:focus-visible{box-shadow:inset 0 0 0 2px var(--rw-accent)}
  runway-section.is-dragging .rw__stage{cursor:grabbing}
  .rw__floor{position:absolute;left:0;right:0;bottom:0;height:38%;pointer-events:none;background:linear-gradient(to top,color-mix(in srgb,var(--rw-text) 7%,transparent),color-mix(in srgb,var(--rw-text) 2%,transparent) 55%,transparent)}
  .rw__spot{position:absolute;left:var(--rw-ax);bottom:-16%;width:min(60%,680px);aspect-ratio:2.4;transform:translateX(-50%);background:radial-gradient(closest-side,rgb(255 255 255/.75),rgb(255 255 255/.25) 55%,rgb(255 255 255/0));pointer-events:none;mix-blend-mode:soft-light}
  .rw__haze{position:absolute;inset:0;background:radial-gradient(120% 70% at var(--rw-ax) 100%,transparent 40%,color-mix(in srgb,var(--rw-text) 5%,transparent));pointer-events:none;-webkit-mask-image:linear-gradient(to bottom,transparent,#000 45%);mask-image:linear-gradient(to bottom,transparent,#000 45%)}
  .rw__model{position:absolute;left:0;bottom:0;transform-origin:50% 100%;will-change:transform,opacity;opacity:0}
  .rw__body{position:relative;transform-origin:50% 100%;will-change:transform}
  .rw__figure{position:relative;height:var(--rw-model-h);aspect-ratio:var(--rw-ar,.353)}
  .rw__art{position:absolute;inset:0;transform:translateY(calc(var(--rw-foot,0) * 100%))}
  .rw__art>img,.rw__art>svg{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:contain;object-position:50% 100%;-webkit-user-drag:none;pointer-events:none}
  .rw__reflect{position:absolute;left:0;top:100%;width:100%;height:var(--rw-model-h);transform-origin:50% 50%;pointer-events:none;opacity:.16;-webkit-mask-image:linear-gradient(to top,#000 0%,transparent 22%);mask-image:linear-gradient(to top,#000 0%,transparent 22%);transform:translateY(calc(var(--rw-foot,0) * -2 * var(--rw-model-h))) scaleY(-1)}
  .rw__reflect img,.rw__reflect svg{width:100%;height:100%;object-fit:contain;object-position:50% 100%;display:block}
  .rw__shadow{position:absolute;left:58%;bottom:0;width:150%;height:9%;max-height:46px;min-height:14px;transform:translate(-50%,50%);background:radial-gradient(closest-side,rgb(20 16 12/.30),rgb(20 16 12/.14) 45%,rgb(20 16 12/.04) 75%,rgb(20 16 12/0));filter:blur(2px);pointer-events:none}
  .rw__hit{position:absolute;inset:0;z-index:1;background:none;border:0;padding:0;margin:0;cursor:pointer;border-radius:24px}
  .rw__hit:focus-visible{outline:2px solid var(--rw-accent);outline-offset:6px}

  .rw__pins{position:absolute;inset:0;z-index:2;opacity:0;visibility:hidden;transition:opacity .5s ease,visibility 0s linear .5s}
  .rw__hero.is-on .rw__pins{opacity:1;visibility:visible;transition:opacity .6s ease .45s,visibility 0s}
  .rw__pin{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;padding:0;border:0;background:none;cursor:pointer;display:grid;place-items:center;color:var(--rw-text)}
  .rw__pin-dot{position:relative;width:24px;height:24px;border-radius:50%;background:rgb(255 255 255/.86);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);color:#151413;font-size:11px;font-weight:600;line-height:1;display:grid;place-items:center;box-shadow:0 4px 14px -4px rgb(0 0 0/.35);transition:transform .5s cubic-bezier(.2,1.6,.4,1),background .25s ease,color .25s ease}
  .rw__pin-dot::after{content:"";position:absolute;inset:-5px;border-radius:50%;border:1px solid rgb(255 255 255/.8);animation:rw-ring 2.6s cubic-bezier(.2,.6,.3,1) infinite}
  .rw__pin:hover .rw__pin-dot,.rw__pin.is-hot .rw__pin-dot{transform:scale(1.3);background:var(--rw-accent);color:var(--rw-on-accent)}
  .rw__pin:focus-visible{outline:none}
  .rw__pin:focus-visible .rw__pin-dot{box-shadow:0 0 0 2px var(--rw-stage),0 0 0 4px var(--rw-accent)}

  /* controls — borderless icons */
  .rw__controls{display:flex;align-items:center;gap:20px;padding:6px 44px 30px;position:relative;z-index:5}
  .rw__icon{width:44px;height:44px;flex-shrink:0;display:grid;place-items:center;padding:0;border:0;background:none;color:var(--rw-text);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .5s cubic-bezier(.2,1.6,.4,1),opacity .2s ease}
  .rw__icon svg{transition:transform .5s cubic-bezier(.2,1.6,.4,1)}
  .rw__icon:hover{opacity:.7}
  [data-rw-prev]:hover svg{transform:translateX(-4px)}
  [data-rw-next]:hover svg{transform:translateX(4px)}
  .rw__icon:active svg{transform:scale(.88)}
  .rw__icon:focus-visible,.rw__tick:focus-visible,.rw__add:focus-visible,.rw__cta:focus-visible,.rw__confirm:focus-visible{outline:2px solid var(--rw-accent);outline-offset:2px;border-radius:4px}
  .rw__ticks{flex:1 1 auto;display:flex;gap:6px;min-width:0}
  .rw__tick{flex:0 1 44px;min-width:14px;height:44px;border:0;background:none;padding:0;margin:0;cursor:pointer;display:flex;flex-direction:column;justify-content:center;gap:9px;color:var(--rw-muted);text-align:left;font:inherit;transition:flex-basis .8s cubic-bezier(.2,1.25,.3,1),color .3s ease}
  .rw__tick[aria-current="true"]{flex:0 0 190px;color:var(--rw-text)}
  .rw__tick-bar{position:relative;display:block;height:2px;width:100%;overflow:hidden;background:color-mix(in srgb,var(--rw-text) 14%,transparent)}
  .rw__tick-bar::after{content:"";position:absolute;inset:0;background:var(--rw-text);transform:scaleX(0);transform-origin:0 50%}
  .rw__tick.is-past .rw__tick-bar::after{transform:scaleX(1);opacity:.35}
  .rw__tick[aria-current="true"] .rw__tick-bar::after{transform:scaleX(1);background:var(--rw-accent);opacity:1}
  runway-section.is-playing .rw__tick[aria-current="true"] .rw__tick-bar::after{transform:scaleX(0)}
  runway-section.is-playing .rw__tick[aria-current="true"].is-run .rw__tick-bar::after{animation:rw-fill var(--rw-speed) linear forwards}
  .rw__tick-label{font-size:var(--rw-label);letter-spacing:.12em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;font-variant-numeric:tabular-nums}
  .rw__tick-name{display:none}
  .rw__tick[aria-current="true"] .rw__tick-name{display:inline}
  .rw__auto .rw__i-pause,runway-section.is-playing .rw__auto .rw__i-play{display:none}
  runway-section.is-playing .rw__auto .rw__i-pause{display:block}

  /* panel */
  .rw__panel{position:relative;background:var(--rw-panel);min-width:0}
  .rw__panel.has-rule{border-left:1px solid var(--rw-line)}
  .rw__panel-inner{position:absolute;inset:0;display:flex;flex-direction:column}
  .rw__panel-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:44px var(--rw-panel-pad) 18px}
  .rw__panel-title{margin:0;font-family:var(--rw-hf);font-weight:var(--rw-hw);font-size:var(--rw-ph);line-height:1.1;color:var(--rw-head)}
  .rw__panel-title em{font-style:italic}
  .rw__label{font-size:var(--rw-label);letter-spacing:.16em;text-transform:uppercase;color:var(--rw-muted);white-space:nowrap}
  .rw__look-panel{display:flex;flex-direction:column;flex:1 1 auto;min-height:0}
  .rw__look-panel[hidden]{display:none}
  .rw__items{list-style:none;margin:0;padding:6px var(--rw-panel-pad) 20px;display:flex;flex-direction:column;overflow-y:auto;flex:1 1 auto;min-height:0;overscroll-behavior:contain;scrollbar-width:thin}
  runway-section.rw--cards .rw__items{gap:12px;padding-top:10px}
  .rw__item{position:relative;flex-shrink:0;display:grid;grid-template-columns:var(--rw-thumb) minmax(0,1fr) 44px;column-gap:18px;align-items:center;padding:18px 0;transition:background .3s ease,border-color .3s ease}
  runway-section.rw--list.has-dividers .rw__item{border-top:1px solid var(--rw-line)}
  runway-section.rw--list.has-dividers .rw__item:last-child{border-bottom:1px solid var(--rw-line)}
  runway-section.rw--cards .rw__item{padding:12px;background:var(--rw-card);border-radius:var(--rw-radius)}
  runway-section.rw--cards.has-border .rw__item{border:1px solid var(--rw-line)}
  runway-section.rw--cards .rw__item.is-hot{border-color:var(--rw-accent)}
  .rw__look-panel.is-in .rw__item{animation:rw-item-in .9s cubic-bezier(.2,1.1,.3,1) backwards;animation-delay:calc(var(--i,0) * 80ms + 140ms)}
  .rw__media{position:relative;display:block;aspect-ratio:4/5;border-radius:var(--rw-thumb-radius);overflow:hidden;background:color-mix(in srgb,var(--rw-text) 5%,var(--rw-panel))}
  .rw__media img,.rw__media svg{width:100%;height:100%;object-fit:cover;display:block;transition:transform .9s cubic-bezier(.2,.8,.2,1)}
  .rw__item:hover .rw__media img{transform:scale(1.05)}
  .rw__num{position:absolute;top:6px;right:6px;width:20px;height:20px;border-radius:50%;background:rgb(255 255 255/.9);color:#151413;font-size:10px;font-weight:600;display:grid;place-items:center;transition:background .3s ease,color .3s ease,transform .45s cubic-bezier(.2,1.6,.4,1)}
  .rw__item.is-hot .rw__num,.rw__item:hover .rw__num{background:var(--rw-accent);color:var(--rw-on-accent);transform:scale(1.12)}
  .rw__tag{position:absolute;top:calc(var(--rw-tag-top) - 7px);left:calc(var(--rw-tag-left) + 8px);z-index:2;display:flex;flex-direction:column;align-items:flex-start;transform-origin:10px 0;pointer-events:none}
  .rw__tag::before{content:"";margin-left:10px;width:1px;height:11px;background:color-mix(in srgb,var(--rw-text) 50%,transparent)}
  .rw__tag-text{background:var(--rw-text);color:var(--rw-panel);font-size:9px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;padding:4px 6px;border-radius:2px;white-space:nowrap}
  .rw__item:hover .rw__tag{animation:rw-swing 1.4s cubic-bezier(.3,.7,.4,1)}
  .rw__info{display:flex;flex-direction:column;gap:5px;min-width:0}
  .rw__type{font-size:var(--rw-label);letter-spacing:.14em;text-transform:uppercase;color:var(--rw-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .rw__name{font-size:var(--rw-pt-size);line-height:1.3;color:inherit;text-decoration:none;font-weight:500}
  .rw__name:hover{text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}
  .rw__price{display:flex;flex-wrap:wrap;gap:8px;align-items:baseline;font-size:var(--rw-price)}
  .rw__price s{font-size:.86em;color:var(--rw-muted)}
  .rw__soldout{font-size:var(--rw-label);letter-spacing:.12em;text-transform:uppercase;color:var(--rw-muted)}
  .rw__add{position:relative;width:44px;height:44px;border:0;background:none;color:var(--rw-text);display:grid;place-items:center;cursor:pointer;padding:0;align-self:end;-webkit-tap-highlight-color:transparent}
  .rw__add>svg{grid-area:1/1;transition:transform .55s cubic-bezier(.2,1.6,.4,1),opacity .2s ease}
  .rw__add:hover:not(:disabled) .rw__i-plus{transform:rotate(90deg) scale(1.1)}
  .rw__add .rw__i-check,.rw__add .rw__i-spin{opacity:0}
  .rw__item.is-picking .rw__i-plus{transform:rotate(45deg)}
  .rw__item.is-loading .rw__i-plus,.rw__item.is-added .rw__i-plus{opacity:0}
  .rw__item.is-loading .rw__i-spin{opacity:1;animation:rw-spin .8s linear infinite}
  .rw__item.is-added .rw__i-check{opacity:1;animation:rw-pop .6s cubic-bezier(.2,1.6,.4,1);color:var(--rw-accent)}
  .rw__add:disabled{opacity:.3;cursor:not-allowed}

  /* variant picker — follows the theme's variant pill / dropdown tokens */
  .rw__picker{grid-column:1/-1;display:flex;flex-direction:column;gap:14px;padding-top:16px}
  .rw__picker[hidden]{display:none}
  .rw__picker:not([hidden]){animation:rw-drop .55s cubic-bezier(.2,1.3,.4,1)}
  .rw__opt{border:0;margin:0;padding:0;min-width:0}
  .rw__opt-name{padding:0;margin:0 0 8px;font-size:var(--rw-opt);color:var(--rw-text)}
  .rw__opt-name span{color:var(--rw-muted)}
  .rw__opt-values{display:flex;flex-wrap:wrap;gap:var(--variant-picker-button-gap,8px)}
  .rw__pill{position:relative;display:inline-flex;cursor:pointer}
  .rw__pill input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer}
  .rw__pill-label{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:var(--variant-picker-button-height,40px);padding:0 var(--variant-picker-button-padding,14px);border-radius:var(--style-border-radius-pills,var(--variant-picker-button-radius,999px));border:var(--style-border-width,1px) solid var(--color-variant-border,var(--rw-line));background:var(--color-variant-background,transparent);color:var(--color-variant-text,var(--rw-text));font-size:var(--rw-opt);transition:background .2s ease,color .2s ease,border-color .2s ease}
  .rw__pill:hover .rw__pill-label{border-color:var(--color-variant-hover-border,var(--rw-text));background:var(--color-variant-hover-background,var(--color-variant-background,transparent));color:var(--color-variant-hover-text,var(--color-variant-text,var(--rw-text)))}
  .rw__pill input:checked+.rw__pill-label{background:var(--color-selected-variant-background,var(--rw-text));color:var(--color-selected-variant-text,var(--rw-panel));border-color:var(--color-selected-variant-border,var(--color-selected-variant-background,var(--rw-text)))}
  .rw__pill input:focus-visible+.rw__pill-label{outline:2px solid var(--rw-accent);outline-offset:2px}
  .rw__pill.is-unavailable .rw__pill-label{color:var(--rw-muted);background-image:linear-gradient(to top left,transparent calc(50% - .5px),currentColor calc(50% - .5px),currentColor calc(50% + .5px),transparent calc(50% + .5px))}
  .rw__pill--swatch .rw__pill-label{min-width:0;width:var(--variant-picker-swatch-width,34px);height:var(--variant-picker-swatch-height,34px);min-height:0;padding:0;border-radius:var(--variant-picker-swatch-radius,50%);background:var(--swatch,#ccc) center/cover;box-shadow:inset 0 0 0 1px rgb(0 0 0/.08)}
  .rw__pill--swatch input:checked+.rw__pill-label{background:var(--swatch,#ccc) center/cover;box-shadow:0 0 0 2px var(--rw-panel),0 0 0 3px var(--rw-text)}
  .rw__select{position:relative}
  .rw__select select{appearance:none;-webkit-appearance:none;width:100%;min-height:44px;padding:0 40px 0 14px;font:inherit;font-size:var(--rw-opt);color:var(--rw-text);background:var(--color-input-background,transparent);border:var(--style-border-width-inputs,1px) solid var(--color-input-border,var(--rw-line));border-radius:var(--style-border-radius-inputs,6px);cursor:pointer}
  .rw__select svg{position:absolute;right:14px;top:50%;transform:translateY(-50%);pointer-events:none}
  .rw__confirm{min-height:46px;border:0;border-radius:var(--rw-btn-radius);background:var(--rw-btn-bg);color:var(--rw-btn-fg);font:inherit;font-size:var(--rw-opt);font-weight:500;letter-spacing:.02em;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;transition:transform .4s cubic-bezier(.2,1.5,.4,1),opacity .2s ease}
  .rw__confirm:hover:not(:disabled){transform:translateY(-1px)}
  .rw__confirm:disabled{opacity:.45;cursor:not-allowed}

  .rw__bundle{padding:20px var(--rw-panel-pad) 30px;display:flex;flex-direction:column;gap:16px;background:var(--rw-panel)}
  .rw__bundle.has-rule{border-top:1px solid var(--rw-line)}
  .rw__bundle-row{display:flex;justify-content:space-between;align-items:flex-end;gap:12px}
  .rw__bundle-copy{display:flex;flex-direction:column;gap:3px}
  .rw__bundle-title{font-size:var(--rw-pt-size);font-weight:500}
  .rw__bundle-note{font-size:var(--rw-opt);color:var(--rw-muted)}
  .rw__bundle-price{display:flex;align-items:baseline;gap:10px;white-space:nowrap}
  .rw__bundle-price s{font-size:var(--rw-opt);color:var(--rw-muted)}
  .rw__bundle-price strong{font-family:var(--rw-hf);font-weight:var(--rw-hw);font-size:var(--rw-total)}
  .rw__cta{position:relative;overflow:hidden;min-height:56px;width:100%;border:0;border-radius:var(--rw-btn-radius);background:var(--rw-btn-bg);color:var(--rw-btn-fg);font:inherit;font-size:var(--rw-pt-size);font-weight:500;letter-spacing:.02em;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:12px;transition:transform .45s cubic-bezier(.2,1.5,.4,1),background .35s ease,color .35s ease}
  .rw__cta:hover:not(:disabled){transform:translateY(-2px)}
  .rw__cta:active:not(:disabled){transform:scale(.985)}
  .rw__cta .rw__i-arrow{transition:transform .5s cubic-bezier(.2,1.6,.4,1)}
  .rw__cta:hover .rw__i-arrow{transform:translateX(4px)}
  .rw__cta .rw__i-spin{display:none}
  .rw__cta.is-loading .rw__i-spin{display:block;animation:rw-spin .8s linear infinite}
  .rw__cta.is-loading .rw__i-arrow{display:none}
  .rw__look-panel.is-complete .rw__cta{background:var(--rw-accent);color:var(--rw-on-accent)}
  .rw__cta-done{display:none}
  .rw__look-panel.is-complete .rw__cta-done{display:inline}
  .rw__look-panel.is-complete .rw__cta-add{display:none}
  .rw__cta:disabled{opacity:.5;cursor:not-allowed}
  .rw__msg{margin:0;font-size:var(--rw-opt);line-height:1.45;color:var(--rw-accent)}
  .rw__msg:empty{display:none}
  .rw__sr{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}


  /* queue bodies + morphing hero */
  .rw__actors,.rw__heroes{position:absolute;inset:0}
  .rw__heroes{pointer-events:none;z-index:1500}
  .rw__hero{position:absolute;left:var(--rw-hx,72%);bottom:var(--rw-hy,30px);transform:translateX(-50%) scale(var(--rw-fs,1));transform-origin:50% 100%}
  /* ring + first version: no morph — the hero is an exact match of the front body, shown only at rest */
  runway-section:not(.rw--morph) .rw__morph{transition:none;filter:none;transform:none}
  runway-section:not(.rw--morph) .rw__hero.is-on .rw__morph{opacity:0;visibility:hidden;transition:none}
  runway-section.rw--still:not(.rw--morph) .rw__hero.is-on .rw__morph{opacity:1;visibility:visible}
  runway-section.rw--noshadow .rw__shadow{display:none}
  runway-section:not(.rw--morph):not(.rw--still) .rw__pins{opacity:0;transition:none}
  .rw__morph{position:relative;transform-origin:50% 100%;opacity:0;visibility:hidden;filter:blur(16px) brightness(1.25);transform:scale(.96,.97);transition:opacity calc(var(--rw-morph) * .9) cubic-bezier(.4,0,.2,1),filter var(--rw-morph) cubic-bezier(.4,0,.2,1),transform calc(var(--rw-morph) * 1.2) cubic-bezier(.19,1,.22,1),visibility 0s linear var(--rw-morph)}
  .rw__hero.was .rw__morph{transform:scale(1.04,1.03)}
  .rw__hero.is-on .rw__morph{opacity:1;visibility:visible;filter:none;transform:none;pointer-events:auto;transition-delay:calc(var(--rw-morph) * .18),calc(var(--rw-morph) * .18),calc(var(--rw-morph) * .18),0s}
  runway-section.rw--scroll .rw__morph{transition:none;pointer-events:auto}

  /* mobile scroll mode: the frame pins while the page scrolls */
  runway-section.rw--scroll{padding-block:0}
  runway-section.rw--scroll .rw__sticky{position:sticky;top:var(--rw-stick,0px);height:var(--rw-frame-h,calc(100svh - var(--rw-stick,0px)));display:flex;flex-direction:column;overflow:hidden}
  runway-section.rw--scroll .rw__grid{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;width:100%}
  runway-section.rw--scroll .rw__left{flex:1 1 auto;min-height:0}
  runway-section.rw--scroll .rw__head{padding-top:18px;gap:8px}
  runway-section.rw--scroll .rw__sub{display:none}
  runway-section.rw--scroll .rw__stage{flex:1 1 auto;height:auto;min-height:0;touch-action:pan-y}
  runway-section.rw--scroll .rw__controls{padding-bottom:30px}
  runway-section.rw--scroll .rw__panel{flex:0 0 auto;max-height:46%;overflow-y:auto;overscroll-behavior:contain}
  runway-section.rw--scroll .rw__auto{display:none}

  /* mobile: the look's pieces dock under the runway as a swipeable row of product cards */
  .rw__mhead,.rw__cta-m,.rw__pick-scrim,.rw__picker-head{display:none}
  @media (max-width:749px){
    runway-section .rw__grid{position:relative;overflow:hidden}
    runway-section .rw__left{z-index:1;padding-bottom:var(--rw-bar-r)}
    runway-section .rw__panel{position:relative;z-index:2;flex:0 0 auto;max-height:none;overflow:visible;margin-top:calc(var(--rw-bar-r) * -1);display:flex;flex-direction:column;border-radius:var(--rw-bar-r) var(--rw-bar-r) 0 0}
    runway-section .rw__panel-inner{position:static;display:flex;flex-direction:column}
    runway-section .rw__panel-head{display:none}
    runway-section .rw__look-panel{display:flex;flex-direction:column}
    runway-section .rw__look-panel[hidden]{display:none}
    runway-section .rw__mhead{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:12px 20px 6px}
    runway-section .rw__mhead-title{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-family:var(--rw-hf);font-weight:var(--rw-hw); font-size:var(--rw-ph);line-height:1.15;color:var(--rw-head)}
    runway-section .rw__items,runway-section.rw--cards .rw__items{flex-direction:row;flex:0 0 auto;gap:0;padding:10px 20px 6px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scroll-padding-inline:20px;overscroll-behavior-x:contain;scrollbar-width:none}
    runway-section .rw__items::-webkit-scrollbar{display:none}
    runway-section .rw__item{flex:0 0 calc(100% - 64px);scroll-snap-align:start;margin-right:16px;padding:6px 16px 6px 0;column-gap:14px;border-radius:0}
    runway-section .rw__item:last-child{margin-right:0}
    runway-section .rw__item:only-child{flex-basis:100%;padding-right:0}
    runway-section.rw--list.has-dividers .rw__item,runway-section.rw--list.has-dividers .rw__item:last-child{border-top:0;border-bottom:0}
    runway-section.rw--list.has-dividers .rw__item:not(:last-child){border-right:1px solid var(--rw-line)}
    runway-section.rw--cards .rw__items{gap:10px}
    runway-section.rw--cards .rw__item{margin-right:0;padding:10px;border-radius:var(--rw-radius)}
    runway-section .rw__tag,runway-section.rw--list .rw__tag,runway-section.rw--list .rw__item:not(:first-child) .rw__tag{left:6px;top:-1px}
    runway-section.rw--cards .rw__tag{left:16px;top:3px}
    runway-section .rw__bundle{padding:10px 20px calc(16px + env(safe-area-inset-bottom,0px));gap:10px;flex:0 0 auto}
    runway-section .rw__bundle-row,runway-section .rw__cta-add,runway-section .rw__cta .rw__i-arrow{display:none}
    runway-section .rw__cta-m{display:inline}
    runway-section .rw__look-panel.is-complete .rw__cta-m{display:none}
    runway-section .rw__controls{display:none}
    /* size / colour: a bottom sheet over the page — the script moves it into <body> while it is open */
    .rw-sheet-host .rw__pick-scrim{display:block;position:fixed;inset:0;z-index:2147483000;margin:0;padding:0;border:0;background:rgb(12 10 8/.38);opacity:0;pointer-events:none;transition:opacity .5s var(--rw-ease)}
    .rw-sheet-host.is-open .rw__pick-scrim{opacity:1;pointer-events:auto}
    .rw-sheet-host .rw__picker{position:fixed;left:0;right:0;bottom:0;z-index:2147483001;max-height:min(82vh,640px);overflow-y:auto;overscroll-behavior:contain;gap:18px;padding:14px 20px calc(20px + env(safe-area-inset-bottom,0px));background:var(--rw-panel);color:var(--rw-text);border-radius:var(--rw-bar-r) var(--rw-bar-r) 0 0;box-shadow:0 -24px 60px -24px rgb(0 0 0/.4)}
    .rw-sheet-host .rw__picker::before{content:"";flex:0 0 auto;align-self:center;width:34px;height:4px;border-radius:2px;background:color-mix(in srgb,var(--rw-text) 16%,transparent)}
    .rw-sheet-host .rw__picker:not([hidden]){animation:rw-sheet-up .65s var(--rw-ease-sheet)}
    .rw-sheet-host .rw__picker-head{display:grid;grid-template-columns:52px minmax(0,1fr) 44px;align-items:center;gap:14px;padding-bottom:16px;border-bottom:1px solid var(--rw-line)}
    .rw-sheet-host .rw__picker-thumb{display:block;aspect-ratio:auto;border-radius:var(--rw-thumb-radius);overflow:hidden;background:color-mix(in srgb,var(--rw-text) 5%,var(--rw-panel))}
    .rw-sheet-host .rw__picker-thumb img,.rw-sheet-host .rw__picker-thumb svg{width:100%;height:100%;object-fit:cover;display:block}
    .rw-sheet-host .rw__picker-meta{display:flex;flex-direction:column;gap:4px;min-width:0}
    .rw-sheet-host .rw__picker-title{font-size:var(--rw-pt-size);font-weight:500;line-height:1.3}
    .rw-sheet-host .rw__picker-price{font-size:var(--rw-price);color:var(--rw-muted)}
    .rw-sheet-host .rw__picker-close{width:44px;height:44px;display:grid;place-items:center;padding:0;border:0;background:none;color:inherit;cursor:pointer;transition:transform .5s var(--rw-ease)}
    .rw-sheet-host .rw__picker-close:active{transform:rotate(90deg) scale(.9)}
    .rw-sheet-host .rw__confirm{min-height:54px}
    runway-section .rw__confirm{min-height:54px}
  }
  @keyframes rw-peek-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  @keyframes rw-ring{0%{transform:scale(.8);opacity:.9}100%{transform:scale(1.7);opacity:0}}
  @keyframes rw-swing{0%{transform:rotate(-16deg)}25%{transform:rotate(11deg)}45%{transform:rotate(-7deg)}65%{transform:rotate(4deg)}82%{transform:rotate(-2deg)}100%{transform:rotate(0)}}
  @keyframes rw-pop{0%{transform:scale(.4)}55%{transform:scale(1.25)}100%{transform:scale(1)}}
  @keyframes rw-item-in{from{opacity:0;transform:translateY(22px);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}
  @keyframes rw-drop{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
  @keyframes rw-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
  @keyframes rw-spin{to{transform:rotate(360deg)}}

  @media (max-width:1099px) and (min-width:750px){
    .rw__grid{grid-template-columns:minmax(0,1fr) min(var(--rw-panel-w),380px)}
    .rw__head{padding:36px 32px 0;flex-direction:column;align-items:flex-start}
    .rw__meta{align-items:flex-start}
    .rw__controls{padding:6px 22px 26px}
    .rw__tick[aria-current="true"]{flex-basis:130px}
  }

  @media (max-width:749px){
    runway-section{
      --rw-h:var(--rw-h-m);--rw-sub:var(--rw-sub-m);--rw-eyebrow:var(--rw-eyebrow-m);--rw-ph:var(--rw-ph-m);
      --rw-pt-size:var(--rw-pt-size-m);--rw-price:var(--rw-price-m);--rw-label:var(--rw-label-m);--rw-chip:var(--rw-chip-m);
      --rw-opt:var(--rw-opt-m);--rw-total:var(--rw-total-m);--rw-thumb:var(--rw-thumb-m);
      --rw-panel-pad:20px
    }
    .rw__grid{display:flex;flex-direction:column}
    .rw__left{flex:1 1 auto;min-height:0}
    .rw__head{padding-top:18px;gap:8px}
    .rw__panel{flex:0 0 auto;max-height:42%;overflow-y:auto;overscroll-behavior:contain}
    .rw__head{flex-direction:column;align-items:stretch;gap:18px;padding:30px 20px 0}
    .rw__intro{gap:10px}
    .rw__meta{flex-direction:row;justify-content:space-between;align-items:center;padding:0}
    .rw__spot{width:120%}
    .rw__controls{gap:2px;padding:0 8px 34px}
    .rw__ticks{gap:4px;padding:0 6px}
    .rw__tick,.rw__tick[aria-current="true"]{flex:1 1 0;min-width:0;gap:0}
    .rw__tick-label{display:none}
    .rw__panel{border-left:0!important}
    .rw__bundle.has-rule{border-top:0}
    .rw__cta{min-height:54px}
  }
  @media (hover:none){.rw__item:hover .rw__media img{transform:none}}
  @media (prefers-reduced-motion:reduce){
    .rw__pin-dot::after,.rw__item:hover .rw__tag,.rw__look-panel.is-in .rw__item,.rw__picker:not([hidden]){animation:none}
    .rw__tick,.rw__icon,.rw__icon svg,.rw__cta,.rw__chip-name{transition:none}
  }


  runway-section{
    --rw-ease:cubic-bezier(.16,1,.3,1);          /* long, silky deceleration */
    --rw-ease-silk:cubic-bezier(.65,0,.35,1);    /* symmetric in-out for sweeps */
    --rw-ease-spring:cubic-bezier(.34,1.56,.64,1);
    --rw-ease-sheet:cubic-bezier(.32,.72,0,1);   /* native bottom-sheet feel */
    --rw-pin-base:.15s;
    -webkit-tap-highlight-color:transparent
  }
  runway-section.rw--morph{--rw-pin-base:.6s}

  /* ---- intro reveal (only once the script runs, so nothing is ever hidden without it) ---- */
  .rw__eyebrow{display:flex;align-items:center;gap:14px}
  .rw__eyebrow::before{content:"";width:32px;height:1px;flex:0 0 auto;background:var(--rw-accent);transform-origin:0 50%}
  runway-section.rw--js .rw__eyebrow,runway-section.rw--js .rw__title,runway-section.rw--js .rw__sub,runway-section.rw--js .rw__panel-head{opacity:0;transform:translateY(22px);filter:blur(8px)}
  runway-section.rw--js .rw__title{letter-spacing:.03em}
  runway-section.rw--js .rw__eyebrow::before{transform:scaleX(0)}
  runway-section.rw--js .rw__stage,runway-section.rw--js .rw__controls{opacity:0}
  runway-section.is-revealed .rw__eyebrow,runway-section.is-revealed .rw__title,runway-section.is-revealed .rw__sub,runway-section.is-revealed .rw__panel-head{opacity:1;transform:none;filter:none;transition:opacity 1.1s var(--rw-ease),transform 1.4s var(--rw-ease),filter 1.1s var(--rw-ease),letter-spacing 1.8s var(--rw-ease)}
  runway-section.is-revealed .rw__title{letter-spacing:-.02em;transition-delay:.12s}
  runway-section.is-revealed .rw__sub{transition-delay:.26s}
  runway-section.is-revealed .rw__panel-head{transition-delay:.34s}
  runway-section.is-revealed .rw__eyebrow::before{transform:scaleX(1);transition:transform 1.6s var(--rw-ease) .35s}
  runway-section.is-revealed .rw__stage{opacity:1;transition:opacity 1.6s var(--rw-ease) .1s}
  runway-section.is-revealed .rw__controls{opacity:1;transition:opacity 1.2s var(--rw-ease) .55s}
  runway-section.rw--js .rw__panel{opacity:0}
  runway-section.is-revealed .rw__panel{opacity:1;transition:opacity 1.2s var(--rw-ease) .25s}

  /* ---- stage atmosphere ---- */
  .rw__spot{animation:rw-breathe 9s ease-in-out infinite}
  .rw__sweep{position:absolute;inset:0;z-index:1550;pointer-events:none;overflow:hidden;mix-blend-mode:soft-light}
  .rw__sweep::before{content:"";position:absolute;top:-20%;bottom:-20%;left:0;width:42%;background:linear-gradient(100deg,transparent,rgb(255 255 255/.25) 42%,rgb(255 255 255/.55) 50%,rgb(255 255 255/.25) 58%,transparent);transform:translateX(-130%) skewX(-12deg);opacity:0}
  .rw__stage.is-sweep .rw__sweep::before{animation:rw-sweep 1.5s var(--rw-ease-silk)}

  /* ---- pins: spring in one by one, double halo, glass tooltip ---- */
  .rw__pin-dot::before{content:"";position:absolute;inset:-5px;border-radius:50%;border:1px solid rgb(255 255 255/.55);animation:rw-ring 2.6s cubic-bezier(.2,.6,.3,1) 1.3s infinite}
  runway-section.rw--still:not(.rw--popup) .rw__hero.is-on .rw__pin-dot{animation:rw-pin-in .9s var(--rw-ease-spring) backwards;animation-delay:calc(var(--pi,1) * 90ms + var(--rw-pin-base))}
  .rw__pin:hover .rw__pin-dot,.rw__pin.is-hot .rw__pin-dot{box-shadow:0 0 0 6px color-mix(in srgb,var(--rw-accent) 22%,transparent),0 8px 20px -6px rgb(0 0 0/.45)}
  .rw__pin::after{content:attr(data-tip);position:absolute;left:calc(100% - 6px);top:50%;max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:7px 12px;border-radius:999px;background:rgb(255 255 255/.88);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:#151413;font-size:11px;font-weight:500;letter-spacing:.04em;line-height:1;box-shadow:0 10px 26px -12px rgb(0 0 0/.4);pointer-events:none;opacity:0;transform:translate(-8px,-50%) scale(.96);transform-origin:0 50%;transition:opacity .35s ease,transform .6s var(--rw-ease)}
  .rw__pin--l::after{left:auto;right:calc(100% - 6px);transform-origin:100% 50%;transform:translate(8px,-50%) scale(.96)}
  .rw__pin.is-hot::after,.rw__pin:focus-visible::after{opacity:1;transform:translate(0,-50%)}
  @media (hover:hover){.rw__pin:hover::after{opacity:1;transform:translate(0,-50%)}}

  /* ---- custom drag cursor (desktop, fine pointer) ---- */
  .rw__cursor{display:none}
  runway-section.rw--cursor .rw__stage,runway-section.rw--cursor .rw__stage *{cursor:none}
  runway-section.rw--cursor .rw__cursor{display:block;position:absolute;left:0;top:0;z-index:1700;width:0;height:0;pointer-events:none;will-change:transform}
  .rw__cursor-in{position:absolute;left:-42px;top:-42px;width:84px;height:84px;border-radius:50%;display:grid;place-items:center;color:var(--rw-text);border:1px solid color-mix(in srgb,var(--rw-text) 28%,transparent);background:color-mix(in srgb,var(--rw-stage) 40%,transparent);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transform:scale(.3);transition:transform .6s var(--rw-ease),opacity .35s ease,background .35s ease,border-color .35s ease,color .35s ease}
  .rw__cursor-label{font-size:10px;letter-spacing:.24em;padding-left:.24em;text-transform:uppercase;white-space:nowrap;transition:opacity .25s ease,letter-spacing .7s var(--rw-ease)}
  .rw__cursor.is-on .rw__cursor-in{opacity:1;transform:scale(1)}
  .rw__cursor.is-on.is-link .rw__cursor-in{transform:scale(.2);background:var(--rw-accent);border-color:transparent}
  .rw__cursor-in>*{grid-area:1/1}
  .rw__cursor-view,.rw__cursor.is-view .rw__cursor-drag{opacity:0}
  .rw__cursor.is-view .rw__cursor-view{opacity:1}
  .rw__cursor.is-link .rw__cursor-label{opacity:0}
  runway-section.is-dragging .rw__cursor.is-on .rw__cursor-in{transform:scale(.74);background:var(--rw-accent);border-color:var(--rw-accent);color:var(--rw-on-accent)}
  runway-section.is-dragging .rw__cursor-label{letter-spacing:.42em}

  /* ---- controls ---- */
  .rw__icon{position:relative}
  .rw__icon::before{content:"";position:absolute;inset:2px;border-radius:50%;border:1px solid currentColor;opacity:0;transform:scale(.55);transition:transform .7s var(--rw-ease),opacity .4s ease}
  .rw__icon:hover{opacity:1}
  .rw__icon:hover::before{opacity:.22;transform:scale(1)}
  .rw__tick:hover{color:var(--rw-text)}
  .rw__tick-bar{transition:transform .5s var(--rw-ease)}
  .rw__tick:hover .rw__tick-bar{transform:scaleY(1.5)}
  .rw__tick-bar::after{transition:transform 1s var(--rw-ease),opacity .4s ease,background .4s ease}
  .rw__tick[aria-current="true"] .rw__tick-name{animation:rw-name-in 1.1s var(--rw-ease) backwards .1s}
  .rw__label.is-swap{animation:rw-fade .8s var(--rw-ease)}

  /* ---- product list ---- */
  .rw__look-panel.is-in .rw__item{animation:rw-item-in 1.1s var(--rw-ease) backwards;animation-delay:calc(var(--i,0) * 85ms + 140ms)}
  .rw__look-panel.is-in .rw__media{animation:rw-curtain 1.2s var(--rw-ease) backwards;animation-delay:calc(var(--i,0) * 85ms + 200ms)}
  .rw__look-panel.is-in .rw__media img{animation:rw-media-in 1.8s var(--rw-ease) backwards;animation-delay:calc(var(--i,0) * 85ms + 200ms)}
  .rw__media img,.rw__media svg{transition:transform 1.4s var(--rw-ease)}
  .rw__item:hover .rw__media img{transform:scale(1.07)}
  .rw__name{align-self:flex-start;background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .7s var(--rw-ease)}
  .rw__name:hover{text-decoration:none;background-size:100% 1px}
  runway-section.rw--list .rw__item::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:1px;background:var(--rw-accent);transform:scaleX(0);transform-origin:0 50%;transition:transform .9s var(--rw-ease);pointer-events:none}
  runway-section.rw--list .rw__item.is-hot::after{transform:scaleX(1)}
  runway-section.rw--cards .rw__item{transition:transform .7s var(--rw-ease),box-shadow .7s var(--rw-ease),border-color .3s ease,background .3s ease}
  @media (hover:hover){
    runway-section.rw--list .rw__item:hover::after{transform:scaleX(1)}
    runway-section.rw--cards .rw__item:hover{transform:translateY(-3px);box-shadow:0 24px 44px -30px rgb(0 0 0/.45)}
  }
  .rw__item.is-loading .rw__media::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,rgb(255 255 255/.5) 50%,transparent 70%);animation:rw-shimmer 1.1s linear infinite}
  .rw__add::before{content:"";position:absolute;inset:4px;border-radius:50%;border:1px solid currentColor;opacity:0;transform:scale(.55);transition:transform .7s var(--rw-ease),opacity .35s ease;pointer-events:none}
  .rw__add:hover:not(:disabled)::before,.rw__item.is-picking .rw__add::before{opacity:.22;transform:scale(1)}
  .rw__item.is-added .rw__add::before{opacity:0}
  .rw__item.is-added .rw__add::after{content:"";position:absolute;inset:4px;border-radius:50%;border:1px solid var(--rw-accent);pointer-events:none;animation:rw-burst 1s var(--rw-ease) forwards}
  .rw__item.is-added .rw__i-check path{stroke-dasharray:24;animation:rw-draw .7s var(--rw-ease) .1s backwards}
  .rw__add:active:not(:disabled)>svg{transform:scale(.86)}

  /* ---- variant picker ---- */
  .rw__picker:not([hidden]){animation:rw-drop .7s var(--rw-ease)}
  .rw__picker:not([hidden]) .rw__opt,.rw__picker:not([hidden]) .rw__confirm{animation:rw-rise .8s var(--rw-ease) backwards}
  .rw__picker:not([hidden]) .rw__opt:nth-child(3){animation-delay:.06s}
  .rw__picker:not([hidden]) .rw__opt:nth-child(4){animation-delay:.12s}
  .rw__picker:not([hidden]) .rw__confirm{animation-delay:.16s}
  .rw__pill-label{transition:background .3s ease,color .3s ease,border-color .3s ease,transform .45s var(--rw-ease-spring),box-shadow .45s var(--rw-ease)}
  .rw__pill:active .rw__pill-label{transform:scale(.94)}
  .rw__pill--swatch:hover .rw__pill-label{transform:scale(1.08)}

  /* ---- buttons: shine sweep ---- */
  .rw__confirm{position:relative;overflow:hidden}
  .rw__cta::before,.rw__confirm::before{content:"";position:absolute;top:0;bottom:0;left:0;width:60%;background:linear-gradient(100deg,transparent,rgb(255 255 255/.26) 50%,transparent);transform:translateX(-140%) skewX(-18deg);transition:transform 1.1s var(--rw-ease);pointer-events:none}
  .rw__cta:hover:not(:disabled)::before,.rw__confirm:hover:not(:disabled)::before{transform:translateX(260%) skewX(-18deg)}
  .rw__cta{transition:transform .6s var(--rw-ease),background .45s ease,color .45s ease,box-shadow .6s var(--rw-ease)}
  .rw__cta:hover:not(:disabled){box-shadow:0 18px 34px -22px color-mix(in srgb,var(--rw-btn-bg) 80%,transparent)}
  .rw__look-panel.is-complete .rw__cta{animation:rw-glow 1.8s var(--rw-ease)}
  .rw__look-panel.is-complete .rw__cta-done{animation:rw-rise .7s var(--rw-ease)}
  .rw__look-panel.is-in .rw__bundle-row{animation:rw-rise 1s var(--rw-ease) backwards .38s}
  .rw__look-panel.is-in .rw__bundle .rw__cta{animation:rw-rise 1s var(--rw-ease) backwards .46s}
  .rw__msg:not(:empty){animation:rw-rise .6s var(--rw-ease)}

  /* ---- button shapes (Customizer) ---- */
  .rw__pill-label{border-radius:var(--rw-pill-radius,999px)}
  .rw__add::before{border-radius:var(--rw-add-radius,50%)}
  runway-section.rw--add-outline .rw__add,runway-section.rw--add-filled .rw__add{width:40px;height:40px;border-radius:var(--rw-add-radius,50%);transition:border-color .3s ease,background .35s ease,color .35s ease}
  runway-section.rw--add-outline .rw__add{border:1px solid color-mix(in srgb,var(--rw-text) 24%,transparent)}
  runway-section.rw--add-outline .rw__add:hover:not(:disabled){border-color:var(--rw-text)}
  runway-section.rw--add-outline .rw__item.is-added .rw__add{border-color:var(--rw-accent)}
  runway-section.rw--add-filled .rw__add{background:var(--rw-btn-bg);color:var(--rw-btn-fg)}
  runway-section.rw--add-filled .rw__item.is-added .rw__add{background:var(--rw-accent);color:var(--rw-on-accent)}
  runway-section.rw--add-filled .rw__item.is-added .rw__i-check{color:var(--rw-on-accent)}
  runway-section.rw--add-outline .rw__add::before,runway-section.rw--add-filled .rw__add::before{inset:-5px}

  /* ---- look popup: the front model on her own, with the piece dots ---- */
  .rw__stage{z-index:0}
  .rw__zoom{position:absolute;inset:0;z-index:1;margin:0;padding:0;border:0;background:none;cursor:zoom-in;border-radius:24px;-webkit-tap-highlight-color:transparent}
  .rw__zoom:focus-visible{outline:2px solid var(--rw-accent);outline-offset:6px}
  runway-section.rw--popup .rw__hero .rw__pins{display:none!important}
  .rw__actors,.rw__heroes,.rw__head,.rw__walk{transition:opacity .7s var(--rw-ease) .2s}
  runway-section.rw--zoom .rw__actors,runway-section.rw--zoom .rw__heroes,runway-section.rw--zoom .rw__head,runway-section.rw--zoom .rw__walk{opacity:0;pointer-events:none;transition:opacity .35s ease}
  .rw__lb{position:absolute;inset:0;z-index:40;visibility:hidden;pointer-events:none;transition:visibility 0s linear .95s}
  runway-section.rw--zoom .rw__lb{visibility:visible;pointer-events:auto;transition:none}
  .rw__lb::before{content:"";position:absolute;inset:0;background:var(--rw-stage);opacity:0;transition:opacity .6s var(--rw-ease) .15s}
  runway-section.rw--zoom .rw__lb::before{opacity:1;transition:opacity .45s ease}
  .rw__lb-stage{position:absolute;inset:88px 48px 48px;display:flex;align-items:flex-end;justify-content:center;cursor:zoom-out}
  .rw__lb-model{position:relative;flex:0 0 auto;cursor:default;transition:transform .95s var(--rw-ease)}
  runway-section.rw--zoom .rw__lb .rw__pins{opacity:1!important;visibility:visible!important;transition:none}
  runway-section.rw--zoom .rw__lb .rw__pin-dot{animation:rw-pin-in .9s var(--rw-ease-spring) backwards;animation-delay:calc(var(--pi,1) * 110ms + .6s)}
  .rw__lb-top{position:absolute;left:0;right:0;top:0;display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding:32px 32px 0 56px;opacity:0;transform:translateY(-10px);transition:opacity .3s ease,transform .5s var(--rw-ease)}
  runway-section.rw--zoom .rw__lb-top{opacity:1;transform:none;transition:opacity .8s var(--rw-ease) .35s,transform 1s var(--rw-ease) .35s}
  .rw__lb-cap{margin:0;display:flex;flex-direction:column;gap:6px;min-width:0}
  .rw__lb-kicker{font-size:var(--rw-label);letter-spacing:.2em;text-transform:uppercase;color:var(--rw-muted);font-variant-numeric:tabular-nums}
  .rw__lb-name{font-family:var(--rw-hf);font-weight:var(--rw-hw);font-size:var(--rw-chip);line-height:1.1;color:var(--rw-head);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .rw__lb-close{position:relative;flex:0 0 auto;width:48px;height:48px;display:grid;place-items:center;padding:0;border:1px solid color-mix(in srgb,var(--rw-text) 22%,transparent);border-radius:50%;background:color-mix(in srgb,var(--rw-panel) 55%,transparent);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:var(--rw-text);cursor:pointer;transition:transform .6s var(--rw-ease),border-color .3s ease}
  .rw__lb-close:hover{transform:rotate(90deg);border-color:var(--rw-text)}
  .rw__lb-close:focus-visible{outline:2px solid var(--rw-accent);outline-offset:3px}
  .rw__lb-hint{position:absolute;left:0;right:0;bottom:16px;margin:0;text-align:center;font-size:var(--rw-label);letter-spacing:.2em;text-transform:uppercase;color:var(--rw-muted);pointer-events:none;opacity:0;transition:opacity .3s ease}
  runway-section.rw--zoom .rw__lb-hint{opacity:1;transition:opacity 1s var(--rw-ease) 1.1s}
  .rw__walk{display:none}

  @keyframes rw-card-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  @keyframes rw-sheet-up{from{transform:translateY(100%)}to{transform:none}}

  /* ---- phones ---- */
  @media (max-width:749px){
    runway-section .rw__title{font-size:min(var(--rw-h),11.5vw)}
    runway-section .rw__items{-webkit-overflow-scrolling:touch}
    runway-section .rw__look-panel.is-in .rw__item{animation:rw-card-in .9s var(--rw-ease) backwards;animation-delay:calc(var(--i,0) * 80ms + 100ms)}
    runway-section .rw__look-panel.is-in .rw__media,runway-section .rw__look-panel.is-in .rw__media img{animation:none}
    runway-section .rw__look-panel.is-in .rw__mhead{animation:rw-fade .8s var(--rw-ease)}
    runway-section .rw__look-panel.is-in .rw__bundle .rw__cta{animation:rw-rise 1s var(--rw-ease) backwards .3s}
    runway-section .rw__item:active .rw__media img{transform:scale(1.04)}
    runway-section .rw__add{align-self:center}
    runway-section .rw__walk{position:absolute;left:50%;bottom:8px;z-index:1600;display:block;width:min(140px,38%);transform:translateX(-50%);pointer-events:none}
    runway-section .rw__walk-line{position:relative;display:block;width:100%;height:2px;overflow:hidden;background:color-mix(in srgb,var(--rw-text) 14%,transparent)}
    runway-section .rw__walk-line::after{content:"";position:absolute;inset:0;background:var(--rw-accent);transform-origin:0 50%;transform:scaleX(var(--rw-progress,0));transition:transform 1.1s var(--rw-ease)}
    runway-section .rw__lb{bottom:var(--rw-bar-r)}   /* clear of the docked panel's rounded top */
    runway-section .rw__lb-stage{inset:72px 16px 40px}
    runway-section .rw__lb-top{padding:16px 12px 0 20px}
    runway-section .rw__lb-close{width:44px;height:44px}
    runway-section .rw__lb-hint{bottom:12px}
    runway-section .rw__pin::after{max-width:150px}
  }
  @media (max-width:374px){
    runway-section .rw__head{padding:22px 16px 0}
    runway-section .rw__mhead{padding-left:16px;padding-right:16px}
    runway-section .rw__items,runway-section.rw--cards .rw__items{padding-left:16px;padding-right:16px;scroll-padding-inline:16px}
    runway-section .rw__item{flex-basis:calc(100% - 44px);column-gap:12px}
    runway-section .rw__bundle{padding-left:16px;padding-right:16px}
  }
  /* phones on their side: keep the models, trim the copy */
  @media (max-height:520px) and (orientation:landscape){
    runway-section .rw__head{padding-top:14px}
    runway-section .rw__sub{display:none}
    runway-section .rw__title{font-size:min(var(--rw-h),36px)}
    runway-section .rw__panel-head{padding-top:18px;padding-bottom:10px}
    runway-section .rw__controls{padding-bottom:8px}
  }

  @keyframes rw-breathe{0%,100%{opacity:.85;transform:translateX(-50%) scale(1)}50%{opacity:1;transform:translateX(-50%) scale(1.06)}}
  @keyframes rw-sweep{0%{transform:translateX(-130%) skewX(-12deg);opacity:0}18%{opacity:1}100%{transform:translateX(330%) skewX(-12deg);opacity:0}}
  @keyframes rw-pin-in{from{transform:scale(0);opacity:0}to{transform:scale(1);opacity:1}}
  @keyframes rw-name-in{from{opacity:0;letter-spacing:.34em}to{opacity:1}}
  @keyframes rw-fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
  @keyframes rw-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
  @keyframes rw-item-in{from{opacity:0;transform:translateY(26px);filter:blur(8px)}to{opacity:1;transform:none;filter:none}}
  @keyframes rw-sheet-item{from{opacity:0;transform:translateY(34px)}to{opacity:1;transform:none}}
  @keyframes rw-curtain{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}
  @keyframes rw-media-in{from{transform:scale(1.22);filter:saturate(.4) brightness(1.08)}to{transform:none;filter:none}}
  @keyframes rw-shimmer{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
  @keyframes rw-burst{from{transform:scale(.55);opacity:.9}to{transform:scale(1.7);opacity:0}}
  @keyframes rw-draw{from{stroke-dashoffset:24}to{stroke-dashoffset:0}}
  @keyframes rw-glow{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--rw-accent) 55%,transparent)}100%{box-shadow:0 0 0 16px color-mix(in srgb,var(--rw-accent) 0%,transparent)}}
  @keyframes rw-sheen{0%,72%{transform:translateX(-140%) skewX(-18deg)}100%{transform:translateX(260%) skewX(-18deg)}}
  @keyframes rw-cue{0%,100%{transform:none}35%{transform:translateY(-3px) scaleX(1.35)}}
  @keyframes rw-bob{0%,100%{transform:none}35%{transform:translateY(-3px)}}
  @keyframes rw-thumb-in{from{opacity:0;transform:translateX(-10px) scale(.6)}to{opacity:1;transform:none}}

  @media (prefers-reduced-motion:reduce){
    runway-section.rw--js .rw__eyebrow,runway-section.rw--js .rw__title,runway-section.rw--js .rw__sub,runway-section.rw--js .rw__panel-head,runway-section.rw--js .rw__stage,runway-section.rw--js .rw__controls,runway-section.rw--js .rw__panel{opacity:1;transform:none;filter:none;transition:none}
    runway-section.rw--js .rw__eyebrow::before{transform:none}
    .rw__spot,.rw__pin-dot,.rw__pin-dot::before,.rw__stage.is-sweep .rw__sweep::before,.rw__look-panel.is-in .rw__item,.rw__look-panel.is-in .rw__media,.rw__look-panel.is-in .rw__media img,
    .rw__picker:not([hidden]) .rw__opt,.rw__picker:not([hidden]) .rw__confirm,.rw__look-panel.is-complete .rw__cta,.rw__look-panel.is-in .rw__bundle-row,.rw__look-panel.is-in .rw__bundle .rw__cta,
    .rw__tick[aria-current="true"] .rw__tick-name,.rw__label.is-swap,.rw__item.is-added .rw__add::after,.rw__item.is-added .rw__i-check path,.rw__item.is-loading .rw__media::after,.rw__msg:not(:empty),
    runway-section .rw__look-panel.is-in .rw__item,runway-section .rw__look-panel.is-in .rw__mhead,runway-section .rw__picker:not([hidden]),runway-section.rw--zoom .rw__lb .rw__pin-dot{animation:none!important}
    .rw__cursor-in,.rw__name,.rw__item::after,.rw__lb-model,.rw__lb::before,.rw__lb-top,.rw__lb-hint,.rw__actors,.rw__heroes,.rw__head,.rw__walk-line::after,.rw-sheet-host .rw__pick-scrim{transition:none!important}
    .rw-sheet-host .rw__picker:not([hidden]){animation:none!important}
  }

  /* ---- theme editor: piece dots always visible on the front model so pins can be placed ---- */
  runway-section.rw--design .rw__hero.is-on .rw__pins{display:block!important;opacity:1!important;visibility:visible!important;transition:none!important}
  runway-section.rw--design .rw__hero.is-on .rw__pin-dot{animation:none!important;transform:none}
  runway-section.rw--design .rw__hero.is-on .rw__pin::after{opacity:1;transform:translate(0,-50%)}

</style><link rel="preload" as="image" href="https://reel-ref-try-the-look.vercel.app/assets/model-1-640.webp" fetchpriority="high"></head><body><header class="site-header shopify-section-group-header-group"><a href="/" target="_top" class="brand" aria-label="Runway home"><img src="https://reel-ref-try-the-look.vercel.app/assets/nike-logo.svg" width="68" height="24" alt="Nike"></a><nav aria-label="Main navigation"><a href="/" target="_top">Home</a><a href="https://nike-makknzjs.myshopify.com/pages/nike-orbit" target="_blank" rel="noopener noreferrer">Nike Orbit</a><a href="https://nike-makknzjs.myshopify.com/pages/scene-rail" target="_blank" rel="noopener noreferrer">Hand Rail Pro</a><a href="/" target="_top" aria-current="page">Runway</a></nav><button id="open-bag" aria-label="Open styling bag"><svg width="22" height="24" viewBox="0 0 24 26" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M4 8h16l1 16H3L4 8zM8 8V6a4 4 0 0 1 8 0v2"/></svg><span data-cart-count>0</span></button></header><main><runway-section
  id="Runway-template--28035983671601__the_runway_wdM8BG"
  class="rw rw--add-icon rw--popup rw--list has-dividers has-border"
  data-feel="balanced"
  data-blur="true"
  data-mblur="true"
  data-style="ring"
  data-mstyle="classic"
  data-fit="true"
  data-height-mode="original"
  data-height-vh="100"
  data-mheight-mode="custom"
  data-mheight-vh="109"
  data-reflect="false"
  data-autoplay="true"
  data-speed="5000"
  data-after-add="stay"
  data-bundle-code=""
  data-msg-choose="Pick a size for: [items]"
  data-msg-error="Couldn’t add to bag. Please try again."
  data-msg-soldout="Sold out"
  style="
    --rw-c-stage: #ffffff;
    --rw-c-panel: #ffffff;
    --rw-c-text: #151413;
    --rw-c-muted: #66625c;
    --rw-c-accent: #0e0e0e;
    --rw-c-on-accent: #ffffff;
    --rw-c-line: #c8c8c8;
    --rw-card: #DFDFDF;
    --rw-hf: var(--font-heading--family, inherit);
    --rw-hw: 400;
    --rw-h-d: 46px; --rw-h-m: 24px;
    --rw-sub-d: 12px; --rw-sub-m: 12px;
    --rw-eyebrow-d: 11px; --rw-eyebrow-m: 10px;
    --rw-label-d: 10px; --rw-label-m: 9px;
    --rw-chip-d: 17px; --rw-chip-m: 18px;
    --rw-ph-d: 18px; --rw-ph-m: 16px;
    --rw-pt-size-d: 13px; --rw-pt-size-m: 12px;
    --rw-price-d: 12px; --rw-price-m: 12px;
    --rw-opt-d: 11px; --rw-opt-m: 11px;
    --rw-total-d: 16px; --rw-total-m: 16px;
    --rw-thumb-d: 92px; --rw-thumb-m: 62px;
    --rw-tag-top: 18px; --rw-tag-left: 0px;
    --rw-thumb-radius: 0px;
    --rw-morph: 900ms; --rw-bar-r: 20px;
    --rw-panel-w: 380px;
    --rw-panel-pad-d: 32px;
    --rw-radius: 0px;
    --rw-max: none;
    --rw-speed: 5s;
    --rw-ax: 40%;
    --rw-btn-radius: 0px; --rw-pill-radius: 30px; --rw-add-radius: 20px;
  "
>
  <div class="rw__sticky">
  <div class="rw__grid">
    <div class="rw__left">
      <div class="rw__head">
        <div class="rw__intro"><h2 class="rw__title">Try the Look.</h2><p class="rw__sub">Six looks, styled head to toe. Tap a pin to see the piece.</p></div>
        <span class="rw__sr" aria-live="polite" aria-atomic="true" data-rw-live></span>
      </div>

      <div class="rw__stage" data-rw-stage tabindex="0" role="region" aria-roledescription="carousel" aria-label="Try the Look. — use arrow keys or swipe to change look"><div class="rw__actors" data-rw-actors>
          <div class="rw__model" data-rw-model data-index="0" aria-hidden="true">
            <span class="rw__shadow" aria-hidden="true"></span>
            <div class="rw__figure" style="--rw-ar: 0.5625;"><div class="rw__art">
              <img src="https://reel-ref-try-the-look.vercel.app/assets/model-1-640.webp" srcset="https://reel-ref-try-the-look.vercel.app/assets/model-1-640.webp 640w, https://reel-ref-try-the-look.vercel.app/assets/original-look-1.webp 1080w" sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px" loading="eager" decoding="async" data-model-image alt="The City Edit" width="1100" height="1956" draggable="false">

              
              <button type="button" class="rw__hit" data-rw-go="0" aria-label="Look 1: The City Edit" tabindex="-1"></button>
            </div></div>
          </div>
          <div class="rw__model" data-rw-model data-index="1" aria-hidden="true">
            <span class="rw__shadow" aria-hidden="true"></span>
            <div class="rw__figure" style="--rw-ar: 0.5625;"><div class="rw__art">
              <img src="https://reel-ref-try-the-look.vercel.app/assets/model-5-640.webp" srcset="https://reel-ref-try-the-look.vercel.app/assets/model-5-640.webp 640w, https://reel-ref-try-the-look.vercel.app/assets/original-look-5.webp 1080w" sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px" loading="eager" decoding="async" data-model-image alt="Gallery Opening" width="1100" height="1956" draggable="false">

              
              <button type="button" class="rw__hit" data-rw-go="1" aria-label="Look 2: Gallery Opening" tabindex="-1"></button>
            </div></div>
          </div>
          <div class="rw__model" data-rw-model data-index="2" aria-hidden="true">
            <span class="rw__shadow" aria-hidden="true"></span>
            <div class="rw__figure" style="--rw-ar: 0.5625;"><div class="rw__art">
              <img src="https://reel-ref-try-the-look.vercel.app/assets/model-4-640.webp" srcset="https://reel-ref-try-the-look.vercel.app/assets/model-4-640.webp 640w, https://reel-ref-try-the-look.vercel.app/assets/original-look-4.webp 1080w" sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px" loading="eager" decoding="async" data-model-image alt="Gallery Opening" width="1100" height="1956" draggable="false">

              
              <button type="button" class="rw__hit" data-rw-go="2" aria-label="Look 3: Gallery Opening" tabindex="-1"></button>
            </div></div>
          </div>
          <div class="rw__model" data-rw-model data-index="3" aria-hidden="true">
            <span class="rw__shadow" aria-hidden="true"></span>
            <div class="rw__figure" style="--rw-ar: 0.5625;"><div class="rw__art">
              <img src="https://reel-ref-try-the-look.vercel.app/assets/model-6-640.webp" srcset="https://reel-ref-try-the-look.vercel.app/assets/model-6-640.webp 640w, https://reel-ref-try-the-look.vercel.app/assets/original-look-6.webp 1080w" sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px" loading="eager" decoding="async" data-model-image alt="Studio Day" width="1100" height="1956" draggable="false">

              
              <button type="button" class="rw__hit" data-rw-go="3" aria-label="Look 4: Studio Day" tabindex="-1"></button>
            </div></div>
          </div>
          <div class="rw__model" data-rw-model data-index="4" aria-hidden="true">
            <span class="rw__shadow" aria-hidden="true"></span>
            <div class="rw__figure" style="--rw-ar: 0.5625;"><div class="rw__art">
              <img src="https://reel-ref-try-the-look.vercel.app/assets/model-3-640.webp" srcset="https://reel-ref-try-the-look.vercel.app/assets/model-3-640.webp 640w, https://reel-ref-try-the-look.vercel.app/assets/original-look-3.webp 1080w" sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px" loading="eager" decoding="async" data-model-image alt="Studio Day" width="1100" height="1956" draggable="false">

              
              <button type="button" class="rw__hit" data-rw-go="4" aria-label="Look 5: Studio Day" tabindex="-1"></button>
            </div></div>
          </div>
          <div class="rw__model" data-rw-model data-index="5" aria-hidden="true">
            <span class="rw__shadow" aria-hidden="true"></span>
            <div class="rw__figure" style="--rw-ar: 0.5625;"><div class="rw__art">
              <img src="https://reel-ref-try-the-look.vercel.app/assets/model-2-640.webp" srcset="https://reel-ref-try-the-look.vercel.app/assets/model-2-640.webp 640w, https://reel-ref-try-the-look.vercel.app/assets/original-look-2.webp 1080w" sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px" loading="eager" decoding="async" data-model-image alt="Studio Day" width="1100" height="1956" draggable="false">

              
              <button type="button" class="rw__hit" data-rw-go="5" aria-label="Look 6: Studio Day" tabindex="-1"></button>
            </div></div>
          </div></div>
        <div class="rw__heroes" data-rw-heroes>
          <div class="rw__hero is-on" data-rw-hero data-index="0" data-name="The City Edit" data-label="Look 1: The City Edit" data-probe="https://reel-ref-try-the-look.vercel.app/assets/model-1-640.webp" >
            <div class="rw__morph">
              <span class="rw__shadow" aria-hidden="true"></span>
              <div class="rw__figure" style="--rw-ar: 0.5625;"><div class="rw__art">
                <img src="https://reel-ref-try-the-look.vercel.app/assets/model-1-640.webp" srcset="https://reel-ref-try-the-look.vercel.app/assets/model-1-640.webp 640w, https://reel-ref-try-the-look.vercel.app/assets/original-look-1.webp 1080w" sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px" loading="eager" decoding="async" data-model-image alt="The City Edit" width="1100" height="1956" draggable="false">

                
<button type="button" class="rw__zoom" data-rw-zoom aria-label="View look: The City Edit" tabindex="-1"></button><div class="rw__pins"><button type="button" class="rw__pin" data-rw-pin="1" data-tip="Air Jordan 12 Retro" style="left: 47%; top: 27%; --pi: 1;" aria-label="1: Air Jordan 12 Retro" tabindex="-1">
                          <span class="rw__pin-dot" aria-hidden="true">1</span>
                        </button><button type="button" class="rw__pin" data-rw-pin="2" data-tip="Tshirt" style="left: 48%; top: 58%; --pi: 2;" aria-label="2: Tshirt" tabindex="-1">
                          <span class="rw__pin-dot" aria-hidden="true">2</span>
                        </button><button type="button" class="rw__pin" data-rw-pin="3" data-tip="Sweatshirt" style="left: 45%; top: 96%; --pi: 3;" aria-label="3: Sweatshirt" tabindex="-1">
                          <span class="rw__pin-dot" aria-hidden="true">3</span>
                        </button></div></div></div>
            </div>
          </div>
          <div class="rw__hero" data-rw-hero data-index="1" data-name="Gallery Opening" data-label="Look 2: Gallery Opening" data-probe="https://reel-ref-try-the-look.vercel.app/assets/model-5-640.webp" >
            <div class="rw__morph">
              <span class="rw__shadow" aria-hidden="true"></span>
              <div class="rw__figure" style="--rw-ar: 0.5625;"><div class="rw__art">
                <img src="https://reel-ref-try-the-look.vercel.app/assets/model-5-640.webp" srcset="https://reel-ref-try-the-look.vercel.app/assets/model-5-640.webp 640w, https://reel-ref-try-the-look.vercel.app/assets/original-look-5.webp 1080w" sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px" loading="eager" decoding="async" data-model-image alt="Gallery Opening" width="1100" height="1956" draggable="false">

                
<button type="button" class="rw__zoom" data-rw-zoom aria-label="View look: Gallery Opening" tabindex="-1"></button><div class="rw__pins"><button type="button" class="rw__pin" data-rw-pin="1" data-tip="Tatum 5 Orbit" style="left: 50%; top: 28%; --pi: 1;" aria-label="1: Tatum 5 Orbit" tabindex="-1">
                          <span class="rw__pin-dot" aria-hidden="true">1</span>
                        </button><button type="button" class="rw__pin" data-rw-pin="2" data-tip="Hoodie Black" style="left: 48%; top: 58%; --pi: 2;" aria-label="2: Hoodie Black" tabindex="-1">
                          <span class="rw__pin-dot" aria-hidden="true">2</span>
                        </button><button type="button" class="rw__pin" data-rw-pin="3" data-tip="Tshirt" style="left: 45%; top: 88%; --pi: 3;" aria-label="3: Tshirt" tabindex="-1">
                          <span class="rw__pin-dot" aria-hidden="true">3</span>
                        </button></div></div></div>
            </div>
          </div>
          <div class="rw__hero" data-rw-hero data-index="2" data-name="Gallery Opening" data-label="Look 3: Gallery Opening" data-probe="https://reel-ref-try-the-look.vercel.app/assets/model-4-640.webp" >
            <div class="rw__morph">
              <span class="rw__shadow" aria-hidden="true"></span>
              <div class="rw__figure" style="--rw-ar: 0.5625;"><div class="rw__art">
                <img src="https://reel-ref-try-the-look.vercel.app/assets/model-4-640.webp" srcset="https://reel-ref-try-the-look.vercel.app/assets/model-4-640.webp 640w, https://reel-ref-try-the-look.vercel.app/assets/original-look-4.webp 1080w" sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px" loading="eager" decoding="async" data-model-image alt="Gallery Opening" width="1100" height="1956" draggable="false">

                
<button type="button" class="rw__zoom" data-rw-zoom aria-label="View look: Gallery Opening" tabindex="-1"></button><div class="rw__pins"><button type="button" class="rw__pin" data-rw-pin="1" data-tip="Sweatshirt Plus" style="left: 50%; top: 28%; --pi: 1;" aria-label="1: Sweatshirt Plus" tabindex="-1">
                          <span class="rw__pin-dot" aria-hidden="true">1</span>
                        </button><button type="button" class="rw__pin" data-rw-pin="2" data-tip="Tatum 5 Orbit" style="left: 48%; top: 58%; --pi: 2;" aria-label="2: Tatum 5 Orbit" tabindex="-1">
                          <span class="rw__pin-dot" aria-hidden="true">2</span>
                        </button><button type="button" class="rw__pin" data-rw-pin="3" data-tip="Tshirt" style="left: 45%; top: 88%; --pi: 3;" aria-label="3: Tshirt" tabindex="-1">
                          <span class="rw__pin-dot" aria-hidden="true">3</span>
                        </button></div></div></div>
            </div>
          </div>
          <div class="rw__hero" data-rw-hero data-index="3" data-name="Studio Day" data-label="Look 4: Studio Day" data-probe="https://reel-ref-try-the-look.vercel.app/assets/model-6-640.webp" >
            <div class="rw__morph">
              <span class="rw__shadow" aria-hidden="true"></span>
              <div class="rw__figure" style="--rw-ar: 0.5625;"><div class="rw__art">
                <img src="https://reel-ref-try-the-look.vercel.app/assets/model-6-640.webp" srcset="https://reel-ref-try-the-look.vercel.app/assets/model-6-640.webp 640w, https://reel-ref-try-the-look.vercel.app/assets/original-look-6.webp 1080w" sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px" loading="eager" decoding="async" data-model-image alt="Studio Day" width="1100" height="1956" draggable="false">

                
<button type="button" class="rw__zoom" data-rw-zoom aria-label="View look: Studio Day" tabindex="-1"></button><div class="rw__pins"><button type="button" class="rw__pin" data-rw-pin="1" data-tip="Hoodie Black" style="left: 50%; top: 28%; --pi: 1;" aria-label="1: Hoodie Black" tabindex="-1">
                          <span class="rw__pin-dot" aria-hidden="true">1</span>
                        </button><button type="button" class="rw__pin" data-rw-pin="2" data-tip="Air Jordan 12 Retro" style="left: 48%; top: 58%; --pi: 2;" aria-label="2: Air Jordan 12 Retro" tabindex="-1">
                          <span class="rw__pin-dot" aria-hidden="true">2</span>
                        </button><button type="button" class="rw__pin" data-rw-pin="3" data-tip="Tshirt" style="left: 45%; top: 88%; --pi: 3;" aria-label="3: Tshirt" tabindex="-1">
                          <span class="rw__pin-dot" aria-hidden="true">3</span>
                        </button></div></div></div>
            </div>
          </div>
          <div class="rw__hero" data-rw-hero data-index="4" data-name="Studio Day" data-label="Look 5: Studio Day" data-probe="https://reel-ref-try-the-look.vercel.app/assets/model-3-640.webp" >
            <div class="rw__morph">
              <span class="rw__shadow" aria-hidden="true"></span>
              <div class="rw__figure" style="--rw-ar: 0.5625;"><div class="rw__art">
                <img src="https://reel-ref-try-the-look.vercel.app/assets/model-3-640.webp" srcset="https://reel-ref-try-the-look.vercel.app/assets/model-3-640.webp 640w, https://reel-ref-try-the-look.vercel.app/assets/original-look-3.webp 1080w" sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px" loading="eager" decoding="async" data-model-image alt="Studio Day" width="1100" height="1956" draggable="false">

                
<button type="button" class="rw__zoom" data-rw-zoom aria-label="View look: Studio Day" tabindex="-1"></button><div class="rw__pins"><button type="button" class="rw__pin" data-rw-pin="1" data-tip="Sweatshirt" style="left: 50%; top: 28%; --pi: 1;" aria-label="1: Sweatshirt" tabindex="-1">
                          <span class="rw__pin-dot" aria-hidden="true">1</span>
                        </button><button type="button" class="rw__pin" data-rw-pin="2" data-tip="Tatum 5 Orbit" style="left: 48%; top: 58%; --pi: 2;" aria-label="2: Tatum 5 Orbit" tabindex="-1">
                          <span class="rw__pin-dot" aria-hidden="true">2</span>
                        </button><button type="button" class="rw__pin" data-rw-pin="3" data-tip="Tshirt" style="left: 45%; top: 88%; --pi: 3;" aria-label="3: Tshirt" tabindex="-1">
                          <span class="rw__pin-dot" aria-hidden="true">3</span>
                        </button></div></div></div>
            </div>
          </div>
          <div class="rw__hero" data-rw-hero data-index="5" data-name="Studio Day" data-label="Look 6: Studio Day" data-probe="https://reel-ref-try-the-look.vercel.app/assets/model-2-640.webp" >
            <div class="rw__morph">
              <span class="rw__shadow" aria-hidden="true"></span>
              <div class="rw__figure" style="--rw-ar: 0.5625;"><div class="rw__art">
                <img src="https://reel-ref-try-the-look.vercel.app/assets/model-2-640.webp" srcset="https://reel-ref-try-the-look.vercel.app/assets/model-2-640.webp 640w, https://reel-ref-try-the-look.vercel.app/assets/original-look-2.webp 1080w" sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px" loading="eager" decoding="async" data-model-image alt="Studio Day" width="1100" height="1956" draggable="false">

                
<button type="button" class="rw__zoom" data-rw-zoom aria-label="View look: Studio Day" tabindex="-1"></button><div class="rw__pins"><button type="button" class="rw__pin" data-rw-pin="1" data-tip="Hoodie" style="left: 50%; top: 28%; --pi: 1;" aria-label="1: Hoodie" tabindex="-1">
                          <span class="rw__pin-dot" aria-hidden="true">1</span>
                        </button><button type="button" class="rw__pin" data-rw-pin="2" data-tip="Luka 5" style="left: 48%; top: 58%; --pi: 2;" aria-label="2: Luka 5" tabindex="-1">
                          <span class="rw__pin-dot" aria-hidden="true">2</span>
                        </button><button type="button" class="rw__pin" data-rw-pin="3" data-tip="Tshirt" style="left: 45%; top: 88%; --pi: 3;" aria-label="3: Tshirt" tabindex="-1">
                          <span class="rw__pin-dot" aria-hidden="true">3</span>
                        </button></div></div></div>
            </div>
          </div></div><span class="rw__sweep" aria-hidden="true"></span><span class="rw__cursor" data-rw-cursor aria-hidden="true"><span class="rw__cursor-in"><span class="rw__cursor-label rw__cursor-drag">Drag</span><span class="rw__cursor-label rw__cursor-view">View</span></span></span><span class="rw__walk" aria-hidden="true"><span class="rw__walk-line"></span></span></div><div class="rw__controls">
          <button type="button" class="rw__icon" data-rw-prev aria-label="Previous look">
            <svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M25 7H1M7 1L1 7l6 6"/></svg>
          </button><div class="rw__ticks"><button type="button" class="rw__tick" data-rw-tick="0" aria-current="true" aria-label="Look 1: The City Edit">
                  <span class="rw__tick-bar" aria-hidden="true"></span>
                  <span class="rw__tick-label" aria-hidden="true">01<span class="rw__tick-name">&nbsp;&nbsp;The City Edit</span></span>
                </button><button type="button" class="rw__tick" data-rw-tick="1" aria-current="false" aria-label="Look 2: Gallery Opening">
                  <span class="rw__tick-bar" aria-hidden="true"></span>
                  <span class="rw__tick-label" aria-hidden="true">02<span class="rw__tick-name">&nbsp;&nbsp;Gallery Opening</span></span>
                </button><button type="button" class="rw__tick" data-rw-tick="2" aria-current="false" aria-label="Look 3: Gallery Opening">
                  <span class="rw__tick-bar" aria-hidden="true"></span>
                  <span class="rw__tick-label" aria-hidden="true">03<span class="rw__tick-name">&nbsp;&nbsp;Gallery Opening</span></span>
                </button><button type="button" class="rw__tick" data-rw-tick="3" aria-current="false" aria-label="Look 4: Studio Day">
                  <span class="rw__tick-bar" aria-hidden="true"></span>
                  <span class="rw__tick-label" aria-hidden="true">04<span class="rw__tick-name">&nbsp;&nbsp;Studio Day</span></span>
                </button><button type="button" class="rw__tick" data-rw-tick="4" aria-current="false" aria-label="Look 5: Studio Day">
                  <span class="rw__tick-bar" aria-hidden="true"></span>
                  <span class="rw__tick-label" aria-hidden="true">05<span class="rw__tick-name">&nbsp;&nbsp;Studio Day</span></span>
                </button><button type="button" class="rw__tick" data-rw-tick="5" aria-current="false" aria-label="Look 6: Studio Day">
                  <span class="rw__tick-bar" aria-hidden="true"></span>
                  <span class="rw__tick-label" aria-hidden="true">06<span class="rw__tick-name">&nbsp;&nbsp;Studio Day</span></span>
                </button></div><button type="button" class="rw__icon rw__auto" data-rw-auto aria-pressed="false" aria-label="Autoplay">
              <svg class="rw__i-play" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M7 4.5v15l12.5-7.5z"/></svg>
              <svg class="rw__i-pause" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M6.5 4.5h3.5v15H6.5zM14 4.5h3.5v15H14z"/></svg>
            </button><button type="button" class="rw__icon" data-rw-next aria-label="Next look">
            <svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M1 7h24M19 1l6 6-6 6"/></svg>
          </button>
        </div><div class="rw__lb" data-rw-lb data-word="Look" role="region" aria-label="View look" aria-hidden="true">
          <div class="rw__lb-stage" data-rw-lb-stage></div>
          <div class="rw__lb-top">
            <p class="rw__lb-cap"><span class="rw__lb-kicker" data-rw-lb-kicker></span><span class="rw__lb-name" data-rw-lb-name></span></p>
            <button type="button" class="rw__lb-close" data-rw-zoom-close aria-label="Close">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>
            </button>
          </div><p class="rw__lb-hint">Tap a dot to shop the piece</p></div></div>

    <aside class="rw__panel has-rule" aria-label="In this look">
      <div class="rw__panel-inner">
        <div class="rw__panel-head">
          <h3 class="rw__panel-title">In this look</h3>
          <span class="rw__label" data-rw-pieces></span>
        </div><div class="rw__look-panel is-in" data-rw-panel="0" ><div class="rw__mhead">
              <span class="rw__mhead-title">The City Edit</span>
              <span class="rw__label">3 pieces</span>
            </div>
            <ul class="rw__items" role="list"><li class="rw__item" data-rw-card="1" style="--i: 1;"  data-title="Air Jordan 12 Retro"><a class="rw__media" href="https://nike-makknzjs.myshopify.com/products/tatum-5-orbit-copy" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit-copy.webp" loading="lazy" decoding="async" alt="" width="400" height="400">
<span class="rw__num">1</span></a>
                    <div class="rw__info"><span class="rw__type">Nikey | Password: 1</span><a class="rw__name" href="https://nike-makknzjs.myshopify.com/products/tatum-5-orbit-copy" target="_blank" rel="noopener noreferrer">Air Jordan 12 Retro</a>
                      <span class="rw__price">
                        <span>$149.00</span></span></div>
                    <button type="button" class="rw__add" data-rw-add  aria-expanded="false" aria-controls="Picker-template--28035983671601__the_runway_wdM8BG-look_bndthK-1" aria-label="Add to bag: Air Jordan 12 Retro" data-added-label="Added to bag: Air Jordan 12 Retro">
                      <svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 4v16M4 12h16"/></svg>
                      <svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                      <svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                    </button><div class="rw__picker" id="Picker-template--28035983671601__the_runway_wdM8BG-look_bndthK-1" data-rw-picker hidden>
                        <div class="rw__picker-head">
                          <span class="rw__picker-thumb" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit-copy.webp" loading="lazy" decoding="async" alt="" width="160" height="160"></span>
                          <span class="rw__picker-meta"><span class="rw__picker-title">Air Jordan 12 Retro</span><span class="rw__picker-price">$149.00</span></span>
                          <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>
                          </button>
                        </div><fieldset class="rw__opt">
                              <legend class="rw__opt-name">Shoe size</legend>
                              <div class="rw__opt-values"><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_bndthK-1-1" value="40" data-rw-option="0" checked><span class="rw__pill-label">40</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_bndthK-1-1" value="41" data-rw-option="0" ><span class="rw__pill-label">41</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_bndthK-1-1" value="42" data-rw-option="0" ><span class="rw__pill-label">42</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_bndthK-1-1" value="43" data-rw-option="0" ><span class="rw__pill-label">43</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_bndthK-1-1" value="44" data-rw-option="0" ><span class="rw__pill-label">44</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_bndthK-1-1" value="45" data-rw-option="0" ><span class="rw__pill-label">45</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_bndthK-1-1" value="46" data-rw-option="0" ><span class="rw__pill-label">46</span></label></div>
                            </fieldset><button type="button" class="rw__confirm" data-rw-confirm >
                          <span data-rw-confirm-label data-add="Add to bag">Add to bag</span>
                          <span class="rw__sr"> — Air Jordan 12 Retro</span>
                        </button>
                        <script type="application/json" data-rw-variants>[{"id":57015167025457,"a":true,"o":["40"]},{"id":57015167058225,"a":true,"o":["41"]},{"id":57015167090993,"a":true,"o":["42"]},{"id":57015167123761,"a":true,"o":["43"]},{"id":57015167156529,"a":true,"o":["44"]},{"id":57015167189297,"a":true,"o":["45"]},{"id":57015167222065,"a":true,"o":["46"]}]<\/script>
                      </div></li><li class="rw__item" data-rw-card="2" style="--i: 2;"  data-title="Tshirt"><a class="rw__media" href="https://nike-makknzjs.myshopify.com/products/tshirt" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp" loading="lazy" decoding="async" alt="" width="400" height="563">
<span class="rw__num">2</span></a>
                    <div class="rw__info"><span class="rw__type">Nike</span><a class="rw__name" href="https://nike-makknzjs.myshopify.com/products/tshirt" target="_blank" rel="noopener noreferrer">Tshirt</a>
                      <span class="rw__price">
                        <span>$199.00</span></span></div>
                    <button type="button" class="rw__add" data-rw-add  aria-expanded="false" aria-controls="Picker-template--28035983671601__the_runway_wdM8BG-look_bndthK-2" aria-label="Add to bag: Tshirt" data-added-label="Added to bag: Tshirt">
                      <svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 4v16M4 12h16"/></svg>
                      <svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                      <svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                    </button><div class="rw__picker" id="Picker-template--28035983671601__the_runway_wdM8BG-look_bndthK-2" data-rw-picker hidden>
                        <div class="rw__picker-head">
                          <span class="rw__picker-thumb" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp" loading="lazy" decoding="async" alt="" width="160" height="225"></span>
                          <span class="rw__picker-meta"><span class="rw__picker-title">Tshirt</span><span class="rw__picker-price">$199.00</span></span>
                          <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>
                          </button>
                        </div><fieldset class="rw__opt">
                              <legend class="rw__opt-name">Size</legend>
                              <div class="rw__opt-values"><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_bndthK-2-1" value="S" data-rw-option="0" checked><span class="rw__pill-label">S</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_bndthK-2-1" value="L" data-rw-option="0" ><span class="rw__pill-label">L</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_bndthK-2-1" value="M" data-rw-option="0" ><span class="rw__pill-label">M</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_bndthK-2-1" value="XL" data-rw-option="0" ><span class="rw__pill-label">XL</span></label></div>
                            </fieldset><button type="button" class="rw__confirm" data-rw-confirm >
                          <span data-rw-confirm-label data-add="Add to bag">Add to bag</span>
                          <span class="rw__sr"> — Tshirt</span>
                        </button>
                        <script type="application/json" data-rw-variants>[{"id":56835911582001,"a":true,"o":["S"]},{"id":56835911614769,"a":true,"o":["L"]},{"id":56835911647537,"a":true,"o":["M"]},{"id":56835911680305,"a":true,"o":["XL"]}]<\/script>
                      </div></li><li class="rw__item" data-rw-card="3" style="--i: 3;"  data-title="Sweatshirt"><a class="rw__media" href="https://nike-makknzjs.myshopify.com/products/sweatshirt" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt.webp" loading="lazy" decoding="async" alt="" width="400" height="581">
<span class="rw__num">3</span></a>
                    <div class="rw__info"><span class="rw__type">Nike</span><a class="rw__name" href="https://nike-makknzjs.myshopify.com/products/sweatshirt" target="_blank" rel="noopener noreferrer">Sweatshirt</a>
                      <span class="rw__price">
                        <span>$199.00</span></span></div>
                    <button type="button" class="rw__add" data-rw-add  aria-expanded="false" aria-controls="Picker-template--28035983671601__the_runway_wdM8BG-look_bndthK-3" aria-label="Add to bag: Sweatshirt" data-added-label="Added to bag: Sweatshirt">
                      <svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 4v16M4 12h16"/></svg>
                      <svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                      <svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                    </button><div class="rw__picker" id="Picker-template--28035983671601__the_runway_wdM8BG-look_bndthK-3" data-rw-picker hidden>
                        <div class="rw__picker-head">
                          <span class="rw__picker-thumb" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt.webp" loading="lazy" decoding="async" alt="" width="160" height="232"></span>
                          <span class="rw__picker-meta"><span class="rw__picker-title">Sweatshirt</span><span class="rw__picker-price">$199.00</span></span>
                          <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>
                          </button>
                        </div><fieldset class="rw__opt">
                              <legend class="rw__opt-name">Size</legend>
                              <div class="rw__opt-values"><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_bndthK-3-1" value="S" data-rw-option="0" checked><span class="rw__pill-label">S</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_bndthK-3-1" value="L" data-rw-option="0" ><span class="rw__pill-label">L</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_bndthK-3-1" value="M" data-rw-option="0" ><span class="rw__pill-label">M</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_bndthK-3-1" value="XL" data-rw-option="0" ><span class="rw__pill-label">XL</span></label></div>
                            </fieldset><button type="button" class="rw__confirm" data-rw-confirm >
                          <span data-rw-confirm-label data-add="Add to bag">Add to bag</span>
                          <span class="rw__sr"> — Sweatshirt</span>
                        </button>
                        <script type="application/json" data-rw-variants>[{"id":56835806396721,"a":true,"o":["S"]},{"id":56835806429489,"a":true,"o":["L"]},{"id":56835806462257,"a":true,"o":["M"]},{"id":56835806495025,"a":true,"o":["XL"]}]<\/script>
                      </div></li></ul>

            <div class="rw__bundle has-rule">
              <p class="rw__msg" data-rw-msg role="status" aria-live="polite"></p><div class="rw__bundle-row">
                  <div class="rw__bundle-copy">
                    <span class="rw__bundle-title">Complete the look</span><span class="rw__bundle-note">Bundle all 3 and save 10%</span></div>
                  <div class="rw__bundle-price"><s>$547.00</s>
                      <strong>$492.30</strong></div>
                </div><button type="button" class="rw__cta" data-rw-all >
                  <span class="rw__cta-add">Add full look to bag</span>
                  <span class="rw__cta-m">Add full look — $492.30</span>
                  <span class="rw__cta-done">Full look in your bag</span>
                  <svg class="rw__i-arrow" width="22" height="12" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M1 7h24M19 1l6 6-6 6"/></svg>
                  <svg class="rw__i-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                </button></div>
            <template data-rw-pieces-text>3 pieces</template>
          </div><div class="rw__look-panel" data-rw-panel="1" hidden><div class="rw__mhead">
              <span class="rw__mhead-title">Gallery Opening</span>
              <span class="rw__label">3 pieces</span>
            </div>
            <ul class="rw__items" role="list"><li class="rw__item" data-rw-card="1" style="--i: 1;"  data-title="Tatum 5 Orbit"><a class="rw__media" href="https://nike-makknzjs.myshopify.com/products/tatum-5-orbit" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit.webp" loading="lazy" decoding="async" alt="" width="400" height="400">
<span class="rw__num">1</span></a>
                    <div class="rw__info"><span class="rw__type">Nikey | Password: 1</span><a class="rw__name" href="https://nike-makknzjs.myshopify.com/products/tatum-5-orbit" target="_blank" rel="noopener noreferrer">Tatum 5 Orbit</a>
                      <span class="rw__price">
                        <span>$149.00</span></span></div>
                    <button type="button" class="rw__add" data-rw-add  aria-expanded="false" aria-controls="Picker-template--28035983671601__the_runway_wdM8BG-look_XckgG6-1" aria-label="Add to bag: Tatum 5 Orbit" data-added-label="Added to bag: Tatum 5 Orbit">
                      <svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 4v16M4 12h16"/></svg>
                      <svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                      <svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                    </button><div class="rw__picker" id="Picker-template--28035983671601__the_runway_wdM8BG-look_XckgG6-1" data-rw-picker hidden>
                        <div class="rw__picker-head">
                          <span class="rw__picker-thumb" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit.webp" loading="lazy" decoding="async" alt="" width="160" height="160"></span>
                          <span class="rw__picker-meta"><span class="rw__picker-title">Tatum 5 Orbit</span><span class="rw__picker-price">$149.00</span></span>
                          <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>
                          </button>
                        </div><fieldset class="rw__opt">
                              <legend class="rw__opt-name">Shoe size</legend>
                              <div class="rw__opt-values"><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_XckgG6-1-1" value="40" data-rw-option="0" checked><span class="rw__pill-label">40</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_XckgG6-1-1" value="41" data-rw-option="0" ><span class="rw__pill-label">41</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_XckgG6-1-1" value="42" data-rw-option="0" ><span class="rw__pill-label">42</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_XckgG6-1-1" value="43" data-rw-option="0" ><span class="rw__pill-label">43</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_XckgG6-1-1" value="44" data-rw-option="0" ><span class="rw__pill-label">44</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_XckgG6-1-1" value="45" data-rw-option="0" ><span class="rw__pill-label">45</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_XckgG6-1-1" value="46" data-rw-option="0" ><span class="rw__pill-label">46</span></label></div>
                            </fieldset><button type="button" class="rw__confirm" data-rw-confirm >
                          <span data-rw-confirm-label data-add="Add to bag">Add to bag</span>
                          <span class="rw__sr"> — Tatum 5 Orbit</span>
                        </button>
                        <script type="application/json" data-rw-variants>[{"id":57015166730545,"a":true,"o":["40"]},{"id":57015166763313,"a":true,"o":["41"]},{"id":57015166796081,"a":true,"o":["42"]},{"id":57015166828849,"a":true,"o":["43"]},{"id":57015166861617,"a":true,"o":["44"]},{"id":57015166894385,"a":true,"o":["45"]},{"id":57015166927153,"a":true,"o":["46"]}]<\/script>
                      </div></li><li class="rw__item" data-rw-card="2" style="--i: 2;"  data-title="Hoodie Black"><span class="rw__tag" aria-hidden="true"><span class="rw__tag-text">New</span></span><a class="rw__media" href="https://nike-makknzjs.myshopify.com/products/hoodie-black" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-hoodie-black.webp" loading="lazy" decoding="async" alt="" width="400" height="536">
<span class="rw__num">2</span></a>
                    <div class="rw__info"><span class="rw__type">Nike</span><a class="rw__name" href="https://nike-makknzjs.myshopify.com/products/hoodie-black" target="_blank" rel="noopener noreferrer">Hoodie Black</a>
                      <span class="rw__price">
                        <span>$199.00</span></span></div>
                    <button type="button" class="rw__add" data-rw-add  aria-expanded="false" aria-controls="Picker-template--28035983671601__the_runway_wdM8BG-look_XckgG6-2" aria-label="Add to bag: Hoodie Black" data-added-label="Added to bag: Hoodie Black">
                      <svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 4v16M4 12h16"/></svg>
                      <svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                      <svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                    </button><div class="rw__picker" id="Picker-template--28035983671601__the_runway_wdM8BG-look_XckgG6-2" data-rw-picker hidden>
                        <div class="rw__picker-head">
                          <span class="rw__picker-thumb" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-hoodie-black.webp" loading="lazy" decoding="async" alt="" width="160" height="214"></span>
                          <span class="rw__picker-meta"><span class="rw__picker-title">Hoodie Black</span><span class="rw__picker-price">$199.00</span></span>
                          <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>
                          </button>
                        </div><fieldset class="rw__opt">
                              <legend class="rw__opt-name">Size</legend>
                              <div class="rw__opt-values"><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_XckgG6-2-1" value="S" data-rw-option="0" checked><span class="rw__pill-label">S</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_XckgG6-2-1" value="L" data-rw-option="0" ><span class="rw__pill-label">L</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_XckgG6-2-1" value="M" data-rw-option="0" ><span class="rw__pill-label">M</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_XckgG6-2-1" value="XL" data-rw-option="0" ><span class="rw__pill-label">XL</span></label></div>
                            </fieldset><button type="button" class="rw__confirm" data-rw-confirm >
                          <span data-rw-confirm-label data-add="Add to bag">Add to bag</span>
                          <span class="rw__sr"> — Hoodie Black</span>
                        </button>
                        <script type="application/json" data-rw-variants>[{"id":56836251681073,"a":true,"o":["S"]},{"id":56836251713841,"a":true,"o":["L"]},{"id":56836251746609,"a":true,"o":["M"]},{"id":56836251779377,"a":true,"o":["XL"]}]<\/script>
                      </div></li><li class="rw__item" data-rw-card="3" style="--i: 3;"  data-title="Tshirt"><a class="rw__media" href="https://nike-makknzjs.myshopify.com/products/tshirt" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp" loading="lazy" decoding="async" alt="" width="400" height="563">
<span class="rw__num">3</span></a>
                    <div class="rw__info"><span class="rw__type">Nike</span><a class="rw__name" href="https://nike-makknzjs.myshopify.com/products/tshirt" target="_blank" rel="noopener noreferrer">Tshirt</a>
                      <span class="rw__price">
                        <span>$199.00</span></span></div>
                    <button type="button" class="rw__add" data-rw-add  aria-expanded="false" aria-controls="Picker-template--28035983671601__the_runway_wdM8BG-look_XckgG6-3" aria-label="Add to bag: Tshirt" data-added-label="Added to bag: Tshirt">
                      <svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 4v16M4 12h16"/></svg>
                      <svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                      <svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                    </button><div class="rw__picker" id="Picker-template--28035983671601__the_runway_wdM8BG-look_XckgG6-3" data-rw-picker hidden>
                        <div class="rw__picker-head">
                          <span class="rw__picker-thumb" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp" loading="lazy" decoding="async" alt="" width="160" height="225"></span>
                          <span class="rw__picker-meta"><span class="rw__picker-title">Tshirt</span><span class="rw__picker-price">$199.00</span></span>
                          <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>
                          </button>
                        </div><fieldset class="rw__opt">
                              <legend class="rw__opt-name">Size</legend>
                              <div class="rw__opt-values"><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_XckgG6-3-1" value="S" data-rw-option="0" checked><span class="rw__pill-label">S</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_XckgG6-3-1" value="L" data-rw-option="0" ><span class="rw__pill-label">L</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_XckgG6-3-1" value="M" data-rw-option="0" ><span class="rw__pill-label">M</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_XckgG6-3-1" value="XL" data-rw-option="0" ><span class="rw__pill-label">XL</span></label></div>
                            </fieldset><button type="button" class="rw__confirm" data-rw-confirm >
                          <span data-rw-confirm-label data-add="Add to bag">Add to bag</span>
                          <span class="rw__sr"> — Tshirt</span>
                        </button>
                        <script type="application/json" data-rw-variants>[{"id":56835911582001,"a":true,"o":["S"]},{"id":56835911614769,"a":true,"o":["L"]},{"id":56835911647537,"a":true,"o":["M"]},{"id":56835911680305,"a":true,"o":["XL"]}]<\/script>
                      </div></li></ul>

            <div class="rw__bundle has-rule">
              <p class="rw__msg" data-rw-msg role="status" aria-live="polite"></p><div class="rw__bundle-row">
                  <div class="rw__bundle-copy">
                    <span class="rw__bundle-title">Complete the look</span><span class="rw__bundle-note">Bundle all 3 and save 10%</span></div>
                  <div class="rw__bundle-price"><s>$547.00</s>
                      <strong>$492.30</strong></div>
                </div><button type="button" class="rw__cta" data-rw-all >
                  <span class="rw__cta-add">Add full look to bag</span>
                  <span class="rw__cta-m">Add full look — $492.30</span>
                  <span class="rw__cta-done">Full look in your bag</span>
                  <svg class="rw__i-arrow" width="22" height="12" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M1 7h24M19 1l6 6-6 6"/></svg>
                  <svg class="rw__i-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                </button></div>
            <template data-rw-pieces-text>3 pieces</template>
          </div><div class="rw__look-panel" data-rw-panel="2" hidden><div class="rw__mhead">
              <span class="rw__mhead-title">Gallery Opening</span>
              <span class="rw__label">3 pieces</span>
            </div>
            <ul class="rw__items" role="list"><li class="rw__item" data-rw-card="1" style="--i: 1;"  data-title="Sweatshirt Plus"><a class="rw__media" href="https://nike-makknzjs.myshopify.com/products/sweatshirt-plus" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt-plus.webp" loading="lazy" decoding="async" alt="" width="400" height="610">
<span class="rw__num">1</span></a>
                    <div class="rw__info"><span class="rw__type">Nike</span><a class="rw__name" href="https://nike-makknzjs.myshopify.com/products/sweatshirt-plus" target="_blank" rel="noopener noreferrer">Sweatshirt Plus</a>
                      <span class="rw__price">
                        <span>$199.00</span></span></div>
                    <button type="button" class="rw__add" data-rw-add  aria-expanded="false" aria-controls="Picker-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-1" aria-label="Add to bag: Sweatshirt Plus" data-added-label="Added to bag: Sweatshirt Plus">
                      <svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 4v16M4 12h16"/></svg>
                      <svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                      <svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                    </button><div class="rw__picker" id="Picker-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-1" data-rw-picker hidden>
                        <div class="rw__picker-head">
                          <span class="rw__picker-thumb" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt-plus.webp" loading="lazy" decoding="async" alt="" width="160" height="244"></span>
                          <span class="rw__picker-meta"><span class="rw__picker-title">Sweatshirt Plus</span><span class="rw__picker-price">$199.00</span></span>
                          <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>
                          </button>
                        </div><fieldset class="rw__opt">
                              <legend class="rw__opt-name">Size</legend>
                              <div class="rw__opt-values"><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-1-1" value="S" data-rw-option="0" checked><span class="rw__pill-label">S</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-1-1" value="L" data-rw-option="0" ><span class="rw__pill-label">L</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-1-1" value="M" data-rw-option="0" ><span class="rw__pill-label">M</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-1-1" value="XL" data-rw-option="0" ><span class="rw__pill-label">XL</span></label></div>
                            </fieldset><button type="button" class="rw__confirm" data-rw-confirm >
                          <span data-rw-confirm-label data-add="Add to bag">Add to bag</span>
                          <span class="rw__sr"> — Sweatshirt Plus</span>
                        </button>
                        <script type="application/json" data-rw-variants>[{"id":56836143743281,"a":true,"o":["S"]},{"id":56836143776049,"a":true,"o":["L"]},{"id":56836143808817,"a":true,"o":["M"]},{"id":56836143841585,"a":true,"o":["XL"]}]<\/script>
                      </div></li><li class="rw__item" data-rw-card="2" style="--i: 2;"  data-title="Tatum 5 Orbit"><span class="rw__tag" aria-hidden="true"><span class="rw__tag-text">New</span></span><a class="rw__media" href="https://nike-makknzjs.myshopify.com/products/tatum-5-orbit" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit.webp" loading="lazy" decoding="async" alt="" width="400" height="400">
<span class="rw__num">2</span></a>
                    <div class="rw__info"><span class="rw__type">Nikey | Password: 1</span><a class="rw__name" href="https://nike-makknzjs.myshopify.com/products/tatum-5-orbit" target="_blank" rel="noopener noreferrer">Tatum 5 Orbit</a>
                      <span class="rw__price">
                        <span>$149.00</span></span></div>
                    <button type="button" class="rw__add" data-rw-add  aria-expanded="false" aria-controls="Picker-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-2" aria-label="Add to bag: Tatum 5 Orbit" data-added-label="Added to bag: Tatum 5 Orbit">
                      <svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 4v16M4 12h16"/></svg>
                      <svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                      <svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                    </button><div class="rw__picker" id="Picker-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-2" data-rw-picker hidden>
                        <div class="rw__picker-head">
                          <span class="rw__picker-thumb" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit.webp" loading="lazy" decoding="async" alt="" width="160" height="160"></span>
                          <span class="rw__picker-meta"><span class="rw__picker-title">Tatum 5 Orbit</span><span class="rw__picker-price">$149.00</span></span>
                          <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>
                          </button>
                        </div><fieldset class="rw__opt">
                              <legend class="rw__opt-name">Shoe size</legend>
                              <div class="rw__opt-values"><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-2-1" value="40" data-rw-option="0" checked><span class="rw__pill-label">40</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-2-1" value="41" data-rw-option="0" ><span class="rw__pill-label">41</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-2-1" value="42" data-rw-option="0" ><span class="rw__pill-label">42</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-2-1" value="43" data-rw-option="0" ><span class="rw__pill-label">43</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-2-1" value="44" data-rw-option="0" ><span class="rw__pill-label">44</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-2-1" value="45" data-rw-option="0" ><span class="rw__pill-label">45</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-2-1" value="46" data-rw-option="0" ><span class="rw__pill-label">46</span></label></div>
                            </fieldset><button type="button" class="rw__confirm" data-rw-confirm >
                          <span data-rw-confirm-label data-add="Add to bag">Add to bag</span>
                          <span class="rw__sr"> — Tatum 5 Orbit</span>
                        </button>
                        <script type="application/json" data-rw-variants>[{"id":57015166730545,"a":true,"o":["40"]},{"id":57015166763313,"a":true,"o":["41"]},{"id":57015166796081,"a":true,"o":["42"]},{"id":57015166828849,"a":true,"o":["43"]},{"id":57015166861617,"a":true,"o":["44"]},{"id":57015166894385,"a":true,"o":["45"]},{"id":57015166927153,"a":true,"o":["46"]}]<\/script>
                      </div></li><li class="rw__item" data-rw-card="3" style="--i: 3;"  data-title="Tshirt"><a class="rw__media" href="https://nike-makknzjs.myshopify.com/products/tshirt" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp" loading="lazy" decoding="async" alt="" width="400" height="563">
<span class="rw__num">3</span></a>
                    <div class="rw__info"><span class="rw__type">Nike</span><a class="rw__name" href="https://nike-makknzjs.myshopify.com/products/tshirt" target="_blank" rel="noopener noreferrer">Tshirt</a>
                      <span class="rw__price">
                        <span>$199.00</span></span></div>
                    <button type="button" class="rw__add" data-rw-add  aria-expanded="false" aria-controls="Picker-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-3" aria-label="Add to bag: Tshirt" data-added-label="Added to bag: Tshirt">
                      <svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 4v16M4 12h16"/></svg>
                      <svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                      <svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                    </button><div class="rw__picker" id="Picker-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-3" data-rw-picker hidden>
                        <div class="rw__picker-head">
                          <span class="rw__picker-thumb" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp" loading="lazy" decoding="async" alt="" width="160" height="225"></span>
                          <span class="rw__picker-meta"><span class="rw__picker-title">Tshirt</span><span class="rw__picker-price">$199.00</span></span>
                          <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>
                          </button>
                        </div><fieldset class="rw__opt">
                              <legend class="rw__opt-name">Size</legend>
                              <div class="rw__opt-values"><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-3-1" value="S" data-rw-option="0" checked><span class="rw__pill-label">S</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-3-1" value="L" data-rw-option="0" ><span class="rw__pill-label">L</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-3-1" value="M" data-rw-option="0" ><span class="rw__pill-label">M</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_rLfAhC-3-1" value="XL" data-rw-option="0" ><span class="rw__pill-label">XL</span></label></div>
                            </fieldset><button type="button" class="rw__confirm" data-rw-confirm >
                          <span data-rw-confirm-label data-add="Add to bag">Add to bag</span>
                          <span class="rw__sr"> — Tshirt</span>
                        </button>
                        <script type="application/json" data-rw-variants>[{"id":56835911582001,"a":true,"o":["S"]},{"id":56835911614769,"a":true,"o":["L"]},{"id":56835911647537,"a":true,"o":["M"]},{"id":56835911680305,"a":true,"o":["XL"]}]<\/script>
                      </div></li></ul>

            <div class="rw__bundle has-rule">
              <p class="rw__msg" data-rw-msg role="status" aria-live="polite"></p><div class="rw__bundle-row">
                  <div class="rw__bundle-copy">
                    <span class="rw__bundle-title">Complete the look</span><span class="rw__bundle-note">Bundle all 3 and save 10%</span></div>
                  <div class="rw__bundle-price"><s>$547.00</s>
                      <strong>$492.30</strong></div>
                </div><button type="button" class="rw__cta" data-rw-all >
                  <span class="rw__cta-add">Add full look to bag</span>
                  <span class="rw__cta-m">Add full look — $492.30</span>
                  <span class="rw__cta-done">Full look in your bag</span>
                  <svg class="rw__i-arrow" width="22" height="12" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M1 7h24M19 1l6 6-6 6"/></svg>
                  <svg class="rw__i-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                </button></div>
            <template data-rw-pieces-text>3 pieces</template>
          </div><div class="rw__look-panel" data-rw-panel="3" hidden><div class="rw__mhead">
              <span class="rw__mhead-title">Studio Day</span>
              <span class="rw__label">3 pieces</span>
            </div>
            <ul class="rw__items" role="list"><li class="rw__item" data-rw-card="1" style="--i: 1;"  data-title="Hoodie Black"><a class="rw__media" href="https://nike-makknzjs.myshopify.com/products/hoodie-black" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-hoodie-black.webp" loading="lazy" decoding="async" alt="" width="400" height="536">
<span class="rw__num">1</span></a>
                    <div class="rw__info"><span class="rw__type">Nike</span><a class="rw__name" href="https://nike-makknzjs.myshopify.com/products/hoodie-black" target="_blank" rel="noopener noreferrer">Hoodie Black</a>
                      <span class="rw__price">
                        <span>$199.00</span></span></div>
                    <button type="button" class="rw__add" data-rw-add  aria-expanded="false" aria-controls="Picker-template--28035983671601__the_runway_wdM8BG-look_FKg67q-1" aria-label="Add to bag: Hoodie Black" data-added-label="Added to bag: Hoodie Black">
                      <svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 4v16M4 12h16"/></svg>
                      <svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                      <svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                    </button><div class="rw__picker" id="Picker-template--28035983671601__the_runway_wdM8BG-look_FKg67q-1" data-rw-picker hidden>
                        <div class="rw__picker-head">
                          <span class="rw__picker-thumb" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-hoodie-black.webp" loading="lazy" decoding="async" alt="" width="160" height="214"></span>
                          <span class="rw__picker-meta"><span class="rw__picker-title">Hoodie Black</span><span class="rw__picker-price">$199.00</span></span>
                          <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>
                          </button>
                        </div><fieldset class="rw__opt">
                              <legend class="rw__opt-name">Size</legend>
                              <div class="rw__opt-values"><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_FKg67q-1-1" value="S" data-rw-option="0" checked><span class="rw__pill-label">S</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_FKg67q-1-1" value="L" data-rw-option="0" ><span class="rw__pill-label">L</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_FKg67q-1-1" value="M" data-rw-option="0" ><span class="rw__pill-label">M</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_FKg67q-1-1" value="XL" data-rw-option="0" ><span class="rw__pill-label">XL</span></label></div>
                            </fieldset><button type="button" class="rw__confirm" data-rw-confirm >
                          <span data-rw-confirm-label data-add="Add to bag">Add to bag</span>
                          <span class="rw__sr"> — Hoodie Black</span>
                        </button>
                        <script type="application/json" data-rw-variants>[{"id":56836251681073,"a":true,"o":["S"]},{"id":56836251713841,"a":true,"o":["L"]},{"id":56836251746609,"a":true,"o":["M"]},{"id":56836251779377,"a":true,"o":["XL"]}]<\/script>
                      </div></li><li class="rw__item" data-rw-card="2" style="--i: 2;"  data-title="Air Jordan 12 Retro"><a class="rw__media" href="https://nike-makknzjs.myshopify.com/products/tatum-5-orbit-copy" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit-copy.webp" loading="lazy" decoding="async" alt="" width="400" height="400">
<span class="rw__num">2</span></a>
                    <div class="rw__info"><span class="rw__type">Nikey | Password: 1</span><a class="rw__name" href="https://nike-makknzjs.myshopify.com/products/tatum-5-orbit-copy" target="_blank" rel="noopener noreferrer">Air Jordan 12 Retro</a>
                      <span class="rw__price">
                        <span>$149.00</span></span></div>
                    <button type="button" class="rw__add" data-rw-add  aria-expanded="false" aria-controls="Picker-template--28035983671601__the_runway_wdM8BG-look_FKg67q-2" aria-label="Add to bag: Air Jordan 12 Retro" data-added-label="Added to bag: Air Jordan 12 Retro">
                      <svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 4v16M4 12h16"/></svg>
                      <svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                      <svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                    </button><div class="rw__picker" id="Picker-template--28035983671601__the_runway_wdM8BG-look_FKg67q-2" data-rw-picker hidden>
                        <div class="rw__picker-head">
                          <span class="rw__picker-thumb" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit-copy.webp" loading="lazy" decoding="async" alt="" width="160" height="160"></span>
                          <span class="rw__picker-meta"><span class="rw__picker-title">Air Jordan 12 Retro</span><span class="rw__picker-price">$149.00</span></span>
                          <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>
                          </button>
                        </div><fieldset class="rw__opt">
                              <legend class="rw__opt-name">Shoe size</legend>
                              <div class="rw__opt-values"><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_FKg67q-2-1" value="40" data-rw-option="0" checked><span class="rw__pill-label">40</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_FKg67q-2-1" value="41" data-rw-option="0" ><span class="rw__pill-label">41</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_FKg67q-2-1" value="42" data-rw-option="0" ><span class="rw__pill-label">42</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_FKg67q-2-1" value="43" data-rw-option="0" ><span class="rw__pill-label">43</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_FKg67q-2-1" value="44" data-rw-option="0" ><span class="rw__pill-label">44</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_FKg67q-2-1" value="45" data-rw-option="0" ><span class="rw__pill-label">45</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_FKg67q-2-1" value="46" data-rw-option="0" ><span class="rw__pill-label">46</span></label></div>
                            </fieldset><button type="button" class="rw__confirm" data-rw-confirm >
                          <span data-rw-confirm-label data-add="Add to bag">Add to bag</span>
                          <span class="rw__sr"> — Air Jordan 12 Retro</span>
                        </button>
                        <script type="application/json" data-rw-variants>[{"id":57015167025457,"a":true,"o":["40"]},{"id":57015167058225,"a":true,"o":["41"]},{"id":57015167090993,"a":true,"o":["42"]},{"id":57015167123761,"a":true,"o":["43"]},{"id":57015167156529,"a":true,"o":["44"]},{"id":57015167189297,"a":true,"o":["45"]},{"id":57015167222065,"a":true,"o":["46"]}]<\/script>
                      </div></li><li class="rw__item" data-rw-card="3" style="--i: 3;"  data-title="Tshirt"><a class="rw__media" href="https://nike-makknzjs.myshopify.com/products/tshirt" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp" loading="lazy" decoding="async" alt="" width="400" height="563">
<span class="rw__num">3</span></a>
                    <div class="rw__info"><span class="rw__type">Nike</span><a class="rw__name" href="https://nike-makknzjs.myshopify.com/products/tshirt" target="_blank" rel="noopener noreferrer">Tshirt</a>
                      <span class="rw__price">
                        <span>$199.00</span></span></div>
                    <button type="button" class="rw__add" data-rw-add  aria-expanded="false" aria-controls="Picker-template--28035983671601__the_runway_wdM8BG-look_FKg67q-3" aria-label="Add to bag: Tshirt" data-added-label="Added to bag: Tshirt">
                      <svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 4v16M4 12h16"/></svg>
                      <svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                      <svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                    </button><div class="rw__picker" id="Picker-template--28035983671601__the_runway_wdM8BG-look_FKg67q-3" data-rw-picker hidden>
                        <div class="rw__picker-head">
                          <span class="rw__picker-thumb" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp" loading="lazy" decoding="async" alt="" width="160" height="225"></span>
                          <span class="rw__picker-meta"><span class="rw__picker-title">Tshirt</span><span class="rw__picker-price">$199.00</span></span>
                          <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>
                          </button>
                        </div><fieldset class="rw__opt">
                              <legend class="rw__opt-name">Size</legend>
                              <div class="rw__opt-values"><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_FKg67q-3-1" value="S" data-rw-option="0" checked><span class="rw__pill-label">S</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_FKg67q-3-1" value="L" data-rw-option="0" ><span class="rw__pill-label">L</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_FKg67q-3-1" value="M" data-rw-option="0" ><span class="rw__pill-label">M</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_FKg67q-3-1" value="XL" data-rw-option="0" ><span class="rw__pill-label">XL</span></label></div>
                            </fieldset><button type="button" class="rw__confirm" data-rw-confirm >
                          <span data-rw-confirm-label data-add="Add to bag">Add to bag</span>
                          <span class="rw__sr"> — Tshirt</span>
                        </button>
                        <script type="application/json" data-rw-variants>[{"id":56835911582001,"a":true,"o":["S"]},{"id":56835911614769,"a":true,"o":["L"]},{"id":56835911647537,"a":true,"o":["M"]},{"id":56835911680305,"a":true,"o":["XL"]}]<\/script>
                      </div></li></ul>

            <div class="rw__bundle has-rule">
              <p class="rw__msg" data-rw-msg role="status" aria-live="polite"></p><div class="rw__bundle-row">
                  <div class="rw__bundle-copy">
                    <span class="rw__bundle-title">Complete the look</span><span class="rw__bundle-note">Bundle all 3 and save 10%</span></div>
                  <div class="rw__bundle-price"><s>$547.00</s>
                      <strong>$492.30</strong></div>
                </div><button type="button" class="rw__cta" data-rw-all >
                  <span class="rw__cta-add">Add full look to bag</span>
                  <span class="rw__cta-m">Add full look — $492.30</span>
                  <span class="rw__cta-done">Full look in your bag</span>
                  <svg class="rw__i-arrow" width="22" height="12" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M1 7h24M19 1l6 6-6 6"/></svg>
                  <svg class="rw__i-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                </button></div>
            <template data-rw-pieces-text>3 pieces</template>
          </div><div class="rw__look-panel" data-rw-panel="4" hidden><div class="rw__mhead">
              <span class="rw__mhead-title">Studio Day</span>
              <span class="rw__label">3 pieces</span>
            </div>
            <ul class="rw__items" role="list"><li class="rw__item" data-rw-card="1" style="--i: 1;"  data-title="Sweatshirt"><a class="rw__media" href="https://nike-makknzjs.myshopify.com/products/sweatshirt" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt.webp" loading="lazy" decoding="async" alt="" width="400" height="581">
<span class="rw__num">1</span></a>
                    <div class="rw__info"><span class="rw__type">Nike</span><a class="rw__name" href="https://nike-makknzjs.myshopify.com/products/sweatshirt" target="_blank" rel="noopener noreferrer">Sweatshirt</a>
                      <span class="rw__price">
                        <span>$199.00</span></span></div>
                    <button type="button" class="rw__add" data-rw-add  aria-expanded="false" aria-controls="Picker-template--28035983671601__the_runway_wdM8BG-look_8KREEE-1" aria-label="Add to bag: Sweatshirt" data-added-label="Added to bag: Sweatshirt">
                      <svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 4v16M4 12h16"/></svg>
                      <svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                      <svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                    </button><div class="rw__picker" id="Picker-template--28035983671601__the_runway_wdM8BG-look_8KREEE-1" data-rw-picker hidden>
                        <div class="rw__picker-head">
                          <span class="rw__picker-thumb" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt.webp" loading="lazy" decoding="async" alt="" width="160" height="232"></span>
                          <span class="rw__picker-meta"><span class="rw__picker-title">Sweatshirt</span><span class="rw__picker-price">$199.00</span></span>
                          <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>
                          </button>
                        </div><fieldset class="rw__opt">
                              <legend class="rw__opt-name">Size</legend>
                              <div class="rw__opt-values"><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_8KREEE-1-1" value="S" data-rw-option="0" checked><span class="rw__pill-label">S</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_8KREEE-1-1" value="L" data-rw-option="0" ><span class="rw__pill-label">L</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_8KREEE-1-1" value="M" data-rw-option="0" ><span class="rw__pill-label">M</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_8KREEE-1-1" value="XL" data-rw-option="0" ><span class="rw__pill-label">XL</span></label></div>
                            </fieldset><button type="button" class="rw__confirm" data-rw-confirm >
                          <span data-rw-confirm-label data-add="Add to bag">Add to bag</span>
                          <span class="rw__sr"> — Sweatshirt</span>
                        </button>
                        <script type="application/json" data-rw-variants>[{"id":56835806396721,"a":true,"o":["S"]},{"id":56835806429489,"a":true,"o":["L"]},{"id":56835806462257,"a":true,"o":["M"]},{"id":56835806495025,"a":true,"o":["XL"]}]<\/script>
                      </div></li><li class="rw__item" data-rw-card="2" style="--i: 2;"  data-title="Tatum 5 Orbit"><a class="rw__media" href="https://nike-makknzjs.myshopify.com/products/tatum-5-orbit" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit.webp" loading="lazy" decoding="async" alt="" width="400" height="400">
<span class="rw__num">2</span></a>
                    <div class="rw__info"><span class="rw__type">Nikey | Password: 1</span><a class="rw__name" href="https://nike-makknzjs.myshopify.com/products/tatum-5-orbit" target="_blank" rel="noopener noreferrer">Tatum 5 Orbit</a>
                      <span class="rw__price">
                        <span>$149.00</span></span></div>
                    <button type="button" class="rw__add" data-rw-add  aria-expanded="false" aria-controls="Picker-template--28035983671601__the_runway_wdM8BG-look_8KREEE-2" aria-label="Add to bag: Tatum 5 Orbit" data-added-label="Added to bag: Tatum 5 Orbit">
                      <svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 4v16M4 12h16"/></svg>
                      <svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                      <svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                    </button><div class="rw__picker" id="Picker-template--28035983671601__the_runway_wdM8BG-look_8KREEE-2" data-rw-picker hidden>
                        <div class="rw__picker-head">
                          <span class="rw__picker-thumb" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit.webp" loading="lazy" decoding="async" alt="" width="160" height="160"></span>
                          <span class="rw__picker-meta"><span class="rw__picker-title">Tatum 5 Orbit</span><span class="rw__picker-price">$149.00</span></span>
                          <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>
                          </button>
                        </div><fieldset class="rw__opt">
                              <legend class="rw__opt-name">Shoe size</legend>
                              <div class="rw__opt-values"><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_8KREEE-2-1" value="40" data-rw-option="0" checked><span class="rw__pill-label">40</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_8KREEE-2-1" value="41" data-rw-option="0" ><span class="rw__pill-label">41</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_8KREEE-2-1" value="42" data-rw-option="0" ><span class="rw__pill-label">42</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_8KREEE-2-1" value="43" data-rw-option="0" ><span class="rw__pill-label">43</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_8KREEE-2-1" value="44" data-rw-option="0" ><span class="rw__pill-label">44</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_8KREEE-2-1" value="45" data-rw-option="0" ><span class="rw__pill-label">45</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_8KREEE-2-1" value="46" data-rw-option="0" ><span class="rw__pill-label">46</span></label></div>
                            </fieldset><button type="button" class="rw__confirm" data-rw-confirm >
                          <span data-rw-confirm-label data-add="Add to bag">Add to bag</span>
                          <span class="rw__sr"> — Tatum 5 Orbit</span>
                        </button>
                        <script type="application/json" data-rw-variants>[{"id":57015166730545,"a":true,"o":["40"]},{"id":57015166763313,"a":true,"o":["41"]},{"id":57015166796081,"a":true,"o":["42"]},{"id":57015166828849,"a":true,"o":["43"]},{"id":57015166861617,"a":true,"o":["44"]},{"id":57015166894385,"a":true,"o":["45"]},{"id":57015166927153,"a":true,"o":["46"]}]<\/script>
                      </div></li><li class="rw__item" data-rw-card="3" style="--i: 3;"  data-title="Tshirt"><a class="rw__media" href="https://nike-makknzjs.myshopify.com/products/tshirt" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp" loading="lazy" decoding="async" alt="" width="400" height="563">
<span class="rw__num">3</span></a>
                    <div class="rw__info"><span class="rw__type">Nike</span><a class="rw__name" href="https://nike-makknzjs.myshopify.com/products/tshirt" target="_blank" rel="noopener noreferrer">Tshirt</a>
                      <span class="rw__price">
                        <span>$199.00</span></span></div>
                    <button type="button" class="rw__add" data-rw-add  aria-expanded="false" aria-controls="Picker-template--28035983671601__the_runway_wdM8BG-look_8KREEE-3" aria-label="Add to bag: Tshirt" data-added-label="Added to bag: Tshirt">
                      <svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 4v16M4 12h16"/></svg>
                      <svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                      <svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                    </button><div class="rw__picker" id="Picker-template--28035983671601__the_runway_wdM8BG-look_8KREEE-3" data-rw-picker hidden>
                        <div class="rw__picker-head">
                          <span class="rw__picker-thumb" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp" loading="lazy" decoding="async" alt="" width="160" height="225"></span>
                          <span class="rw__picker-meta"><span class="rw__picker-title">Tshirt</span><span class="rw__picker-price">$199.00</span></span>
                          <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>
                          </button>
                        </div><fieldset class="rw__opt">
                              <legend class="rw__opt-name">Size</legend>
                              <div class="rw__opt-values"><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_8KREEE-3-1" value="S" data-rw-option="0" checked><span class="rw__pill-label">S</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_8KREEE-3-1" value="L" data-rw-option="0" ><span class="rw__pill-label">L</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_8KREEE-3-1" value="M" data-rw-option="0" ><span class="rw__pill-label">M</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_8KREEE-3-1" value="XL" data-rw-option="0" ><span class="rw__pill-label">XL</span></label></div>
                            </fieldset><button type="button" class="rw__confirm" data-rw-confirm >
                          <span data-rw-confirm-label data-add="Add to bag">Add to bag</span>
                          <span class="rw__sr"> — Tshirt</span>
                        </button>
                        <script type="application/json" data-rw-variants>[{"id":56835911582001,"a":true,"o":["S"]},{"id":56835911614769,"a":true,"o":["L"]},{"id":56835911647537,"a":true,"o":["M"]},{"id":56835911680305,"a":true,"o":["XL"]}]<\/script>
                      </div></li></ul>

            <div class="rw__bundle has-rule">
              <p class="rw__msg" data-rw-msg role="status" aria-live="polite"></p><div class="rw__bundle-row">
                  <div class="rw__bundle-copy">
                    <span class="rw__bundle-title">Complete the look</span><span class="rw__bundle-note">Bundle all 3 and save 10%</span></div>
                  <div class="rw__bundle-price"><s>$547.00</s>
                      <strong>$492.30</strong></div>
                </div><button type="button" class="rw__cta" data-rw-all >
                  <span class="rw__cta-add">Add full look to bag</span>
                  <span class="rw__cta-m">Add full look — $492.30</span>
                  <span class="rw__cta-done">Full look in your bag</span>
                  <svg class="rw__i-arrow" width="22" height="12" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M1 7h24M19 1l6 6-6 6"/></svg>
                  <svg class="rw__i-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                </button></div>
            <template data-rw-pieces-text>3 pieces</template>
          </div><div class="rw__look-panel" data-rw-panel="5" hidden><div class="rw__mhead">
              <span class="rw__mhead-title">Studio Day</span>
              <span class="rw__label">3 pieces</span>
            </div>
            <ul class="rw__items" role="list"><li class="rw__item" data-rw-card="1" style="--i: 1;"  data-title="Hoodie"><a class="rw__media" href="https://nike-makknzjs.myshopify.com/products/hoodie" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-hoodie.webp" loading="lazy" decoding="async" alt="" width="400" height="555">
<span class="rw__num">1</span></a>
                    <div class="rw__info"><span class="rw__type">Nike</span><a class="rw__name" href="https://nike-makknzjs.myshopify.com/products/hoodie" target="_blank" rel="noopener noreferrer">Hoodie</a>
                      <span class="rw__price">
                        <span>$199.00</span></span></div>
                    <button type="button" class="rw__add" data-rw-add  aria-expanded="false" aria-controls="Picker-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-1" aria-label="Add to bag: Hoodie" data-added-label="Added to bag: Hoodie">
                      <svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 4v16M4 12h16"/></svg>
                      <svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                      <svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                    </button><div class="rw__picker" id="Picker-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-1" data-rw-picker hidden>
                        <div class="rw__picker-head">
                          <span class="rw__picker-thumb" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-hoodie.webp" loading="lazy" decoding="async" alt="" width="160" height="222"></span>
                          <span class="rw__picker-meta"><span class="rw__picker-title">Hoodie</span><span class="rw__picker-price">$199.00</span></span>
                          <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>
                          </button>
                        </div><fieldset class="rw__opt">
                              <legend class="rw__opt-name">Size</legend>
                              <div class="rw__opt-values"><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-1-1" value="S" data-rw-option="0" checked><span class="rw__pill-label">S</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-1-1" value="L" data-rw-option="0" ><span class="rw__pill-label">L</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-1-1" value="M" data-rw-option="0" ><span class="rw__pill-label">M</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-1-1" value="XL" data-rw-option="0" ><span class="rw__pill-label">XL</span></label></div>
                            </fieldset><button type="button" class="rw__confirm" data-rw-confirm >
                          <span data-rw-confirm-label data-add="Add to bag">Add to bag</span>
                          <span class="rw__sr"> — Hoodie</span>
                        </button>
                        <script type="application/json" data-rw-variants>[{"id":56836002185521,"a":true,"o":["S"]},{"id":56836002218289,"a":true,"o":["L"]},{"id":56836002251057,"a":true,"o":["M"]},{"id":56836002283825,"a":true,"o":["XL"]}]<\/script>
                      </div></li><li class="rw__item" data-rw-card="2" style="--i: 2;"  data-title="Luka 5"><a class="rw__media" href="https://nike-makknzjs.myshopify.com/products/air-jordan-12-retro-copy" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-air-jordan-12-retro-copy.webp" loading="lazy" decoding="async" alt="" width="400" height="400">
<span class="rw__num">2</span></a>
                    <div class="rw__info"><span class="rw__type">Nikey | Password: 1</span><a class="rw__name" href="https://nike-makknzjs.myshopify.com/products/air-jordan-12-retro-copy" target="_blank" rel="noopener noreferrer">Luka 5</a>
                      <span class="rw__price">
                        <span>$149.00</span></span></div>
                    <button type="button" class="rw__add" data-rw-add  aria-expanded="false" aria-controls="Picker-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-2" aria-label="Add to bag: Luka 5" data-added-label="Added to bag: Luka 5">
                      <svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 4v16M4 12h16"/></svg>
                      <svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                      <svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                    </button><div class="rw__picker" id="Picker-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-2" data-rw-picker hidden>
                        <div class="rw__picker-head">
                          <span class="rw__picker-thumb" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-air-jordan-12-retro-copy.webp" loading="lazy" decoding="async" alt="" width="160" height="160"></span>
                          <span class="rw__picker-meta"><span class="rw__picker-title">Luka 5</span><span class="rw__picker-price">$149.00</span></span>
                          <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>
                          </button>
                        </div><fieldset class="rw__opt">
                              <legend class="rw__opt-name">Shoe size</legend>
                              <div class="rw__opt-values"><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-2-1" value="40" data-rw-option="0" checked><span class="rw__pill-label">40</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-2-1" value="41" data-rw-option="0" ><span class="rw__pill-label">41</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-2-1" value="42" data-rw-option="0" ><span class="rw__pill-label">42</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-2-1" value="43" data-rw-option="0" ><span class="rw__pill-label">43</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-2-1" value="44" data-rw-option="0" ><span class="rw__pill-label">44</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-2-1" value="45" data-rw-option="0" ><span class="rw__pill-label">45</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-2-1" value="46" data-rw-option="0" ><span class="rw__pill-label">46</span></label></div>
                            </fieldset><button type="button" class="rw__confirm" data-rw-confirm >
                          <span data-rw-confirm-label data-add="Add to bag">Add to bag</span>
                          <span class="rw__sr"> — Luka 5</span>
                        </button>
                        <script type="application/json" data-rw-variants>[{"id":57015176364337,"a":true,"o":["40"]},{"id":57015176397105,"a":true,"o":["41"]},{"id":57015176429873,"a":true,"o":["42"]},{"id":57015176462641,"a":true,"o":["43"]},{"id":57015176495409,"a":true,"o":["44"]},{"id":57015176528177,"a":true,"o":["45"]},{"id":57015176560945,"a":true,"o":["46"]}]<\/script>
                      </div></li><li class="rw__item" data-rw-card="3" style="--i: 3;"  data-title="Tshirt"><a class="rw__media" href="https://nike-makknzjs.myshopify.com/products/tshirt" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp" loading="lazy" decoding="async" alt="" width="400" height="563">
<span class="rw__num">3</span></a>
                    <div class="rw__info"><span class="rw__type">Nike</span><a class="rw__name" href="https://nike-makknzjs.myshopify.com/products/tshirt" target="_blank" rel="noopener noreferrer">Tshirt</a>
                      <span class="rw__price">
                        <span>$199.00</span></span></div>
                    <button type="button" class="rw__add" data-rw-add  aria-expanded="false" aria-controls="Picker-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-3" aria-label="Add to bag: Tshirt" data-added-label="Added to bag: Tshirt">
                      <svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 4v16M4 12h16"/></svg>
                      <svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                      <svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                    </button><div class="rw__picker" id="Picker-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-3" data-rw-picker hidden>
                        <div class="rw__picker-head">
                          <span class="rw__picker-thumb" aria-hidden="true"><img src="https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp" loading="lazy" decoding="async" alt="" width="160" height="225"></span>
                          <span class="rw__picker-meta"><span class="rw__picker-title">Tshirt</span><span class="rw__picker-price">$199.00</span></span>
                          <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>
                          </button>
                        </div><fieldset class="rw__opt">
                              <legend class="rw__opt-name">Size</legend>
                              <div class="rw__opt-values"><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-3-1" value="S" data-rw-option="0" checked><span class="rw__pill-label">S</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-3-1" value="L" data-rw-option="0" ><span class="rw__pill-label">L</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-3-1" value="M" data-rw-option="0" ><span class="rw__pill-label">M</span></label><label class="rw__pill">
                                    <input type="radio" name="Opt-template--28035983671601__the_runway_wdM8BG-look_N3bfm9-3-1" value="XL" data-rw-option="0" ><span class="rw__pill-label">XL</span></label></div>
                            </fieldset><button type="button" class="rw__confirm" data-rw-confirm >
                          <span data-rw-confirm-label data-add="Add to bag">Add to bag</span>
                          <span class="rw__sr"> — Tshirt</span>
                        </button>
                        <script type="application/json" data-rw-variants>[{"id":56835911582001,"a":true,"o":["S"]},{"id":56835911614769,"a":true,"o":["L"]},{"id":56835911647537,"a":true,"o":["M"]},{"id":56835911680305,"a":true,"o":["XL"]}]<\/script>
                      </div></li></ul>

            <div class="rw__bundle has-rule">
              <p class="rw__msg" data-rw-msg role="status" aria-live="polite"></p><div class="rw__bundle-row">
                  <div class="rw__bundle-copy">
                    <span class="rw__bundle-title">Complete the look</span><span class="rw__bundle-note">Bundle all 3 and save 10%</span></div>
                  <div class="rw__bundle-price"><s>$547.00</s>
                      <strong>$492.30</strong></div>
                </div><button type="button" class="rw__cta" data-rw-all >
                  <span class="rw__cta-add">Add full look to bag</span>
                  <span class="rw__cta-m">Add full look — $492.30</span>
                  <span class="rw__cta-done">Full look in your bag</span>
                  <svg class="rw__i-arrow" width="22" height="12" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M1 7h24M19 1l6 6-6 6"/></svg>
                  <svg class="rw__i-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
                </button></div>
            <template data-rw-pieces-text>3 pieces</template>
          </div></div>
    </aside>
  </div>
  </div>
</runway-section></main><dialog id="bag-dialog"><div class="bag-heading"><h2>Your styling bag</h2><button id="close-bag" aria-label="Close styling bag">×</button></div><p class="bag-note">A local outfit shortlist. No payment or order is collected here. Open a piece on the original demo to continue.</p><div id="bag-items"></div><p id="bag-total"></p><button id="export-bag">Download outfit shortlist</button></dialog><div id="bag-status" role="status" aria-live="polite"></div><script>
const catalog={"source":"https://nike-makknzjs.myshopify.com/pages/runway","looks":[{"name":"The City Edit","description":"A charcoal knit and easy denim.","image":"https://reel-ref-try-the-look.vercel.app/assets/original-look-1.webp","products":["tatum-5-orbit-copy","tshirt","sweatshirt"]},{"name":"Gallery Opening","description":"A clean white tee and relaxed denim.","image":"https://reel-ref-try-the-look.vercel.app/assets/original-look-5.webp","products":["tatum-5-orbit","hoodie-black","tshirt"]},{"name":"Gallery Opening","description":"Olive knitwear. A grounded palette.","image":"https://reel-ref-try-the-look.vercel.app/assets/original-look-4.webp","products":["sweatshirt-plus","tatum-5-orbit","tshirt"]},{"name":"Studio Day","description":"Black, white and laid-back denim.","image":"https://reel-ref-try-the-look.vercel.app/assets/original-look-6.webp","products":["hoodie-black","tatum-5-orbit-copy","tshirt"]},{"name":"Studio Day","description":"Burgundy layers. A tailored perspective.","image":"https://reel-ref-try-the-look.vercel.app/assets/original-look-3.webp","products":["sweatshirt","tatum-5-orbit","tshirt"]},{"name":"Studio Day","description":"A grey crew and your favourite denim.","image":"https://reel-ref-try-the-look.vercel.app/assets/original-look-2.webp","products":["hoodie","air-jordan-12-retro-copy","tshirt"]}],"items":[{"id":"tatum-5-orbit-copy","name":"Air Jordan 12 Retro","type":"From the original lookbook","price":149,"image":"https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit-copy.webp","sizes":["40","41","42","43","44","45","46"],"variants":[{"id":57015167025457,"a":true,"o":["40"]},{"id":57015167058225,"a":true,"o":["41"]},{"id":57015167090993,"a":true,"o":["42"]},{"id":57015167123761,"a":true,"o":["43"]},{"id":57015167156529,"a":true,"o":["44"]},{"id":57015167189297,"a":true,"o":["45"]},{"id":57015167222065,"a":true,"o":["46"]}],"url":"https://nike-makknzjs.myshopify.com/products/tatum-5-orbit-copy"},{"id":"tshirt","name":"Tshirt","type":"From the original lookbook","price":199,"image":"https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp","sizes":["S","L","M","XL"],"variants":[{"id":56835911582001,"a":true,"o":["S"]},{"id":56835911614769,"a":true,"o":["L"]},{"id":56835911647537,"a":true,"o":["M"]},{"id":56835911680305,"a":true,"o":["XL"]}],"url":"https://nike-makknzjs.myshopify.com/products/tshirt"},{"id":"sweatshirt","name":"Sweatshirt","type":"From the original lookbook","price":199,"image":"https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt.webp","sizes":["S","L","M","XL"],"variants":[{"id":56835806396721,"a":true,"o":["S"]},{"id":56835806429489,"a":true,"o":["L"]},{"id":56835806462257,"a":true,"o":["M"]},{"id":56835806495025,"a":true,"o":["XL"]}],"url":"https://nike-makknzjs.myshopify.com/products/sweatshirt"},{"id":"tatum-5-orbit","name":"Tatum 5 Orbit","type":"From the original lookbook","price":149,"image":"https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit.webp","sizes":["40","41","42","43","44","45","46"],"variants":[{"id":57015166730545,"a":true,"o":["40"]},{"id":57015166763313,"a":true,"o":["41"]},{"id":57015166796081,"a":true,"o":["42"]},{"id":57015166828849,"a":true,"o":["43"]},{"id":57015166861617,"a":true,"o":["44"]},{"id":57015166894385,"a":true,"o":["45"]},{"id":57015166927153,"a":true,"o":["46"]}],"url":"https://nike-makknzjs.myshopify.com/products/tatum-5-orbit"},{"id":"hoodie-black","name":"Hoodie Black","type":"From the original lookbook","price":199,"image":"https://reel-ref-try-the-look.vercel.app/assets/source-hoodie-black.webp","sizes":["S","L","M","XL"],"variants":[{"id":56836251681073,"a":true,"o":["S"]},{"id":56836251713841,"a":true,"o":["L"]},{"id":56836251746609,"a":true,"o":["M"]},{"id":56836251779377,"a":true,"o":["XL"]}],"url":"https://nike-makknzjs.myshopify.com/products/hoodie-black"},{"id":"sweatshirt-plus","name":"Sweatshirt Plus","type":"From the original lookbook","price":199,"image":"https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt-plus.webp","sizes":["S","L","M","XL"],"variants":[{"id":56836143743281,"a":true,"o":["S"]},{"id":56836143776049,"a":true,"o":["L"]},{"id":56836143808817,"a":true,"o":["M"]},{"id":56836143841585,"a":true,"o":["XL"]}],"url":"https://nike-makknzjs.myshopify.com/products/sweatshirt-plus"},{"id":"hoodie","name":"Hoodie","type":"From the original lookbook","price":199,"image":"https://reel-ref-try-the-look.vercel.app/assets/source-hoodie.webp","sizes":["S","L","M","XL"],"variants":[{"id":56836002185521,"a":true,"o":["S"]},{"id":56836002218289,"a":true,"o":["L"]},{"id":56836002251057,"a":true,"o":["M"]},{"id":56836002283825,"a":true,"o":["XL"]}],"url":"https://nike-makknzjs.myshopify.com/products/hoodie"},{"id":"air-jordan-12-retro-copy","name":"Luka 5","type":"From the original lookbook","price":149,"image":"https://reel-ref-try-the-look.vercel.app/assets/source-air-jordan-12-retro-copy.webp","sizes":["40","41","42","43","44","45","46"],"variants":[{"id":57015176364337,"a":true,"o":["40"]},{"id":57015176397105,"a":true,"o":["41"]},{"id":57015176429873,"a":true,"o":["42"]},{"id":57015176462641,"a":true,"o":["43"]},{"id":57015176495409,"a":true,"o":["44"]},{"id":57015176528177,"a":true,"o":["45"]},{"id":57015176560945,"a":true,"o":["46"]}],"url":"https://nike-makknzjs.myshopify.com/products/air-jordan-12-retro-copy"}]};
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
let bag=[];try{bag=JSON.parse(localStorage.getItem('runway-styling-bag-v3')||'[]').filter(x=>Number.isSafeInteger(x.id)&&x.quantity>0&&x.quantity<=20).slice(0,50)}catch(e){}
const find=id=>catalog.items.find(p=>p.variants.some(v=>v.id===id));
const dialog=document.querySelector('#bag-dialog');
function renderBag(){document.querySelectorAll('[data-cart-count]').forEach(e=>e.textContent=bag.reduce((a,b)=>a+b.quantity,0));const box=document.querySelector('#bag-items');box.replaceChildren();let sum=0;bag.forEach(entry=>{const p=find(entry.id);if(!p)return;sum+=p.price*entry.quantity;const row=document.createElement('div');row.className='bag-row';const img=document.createElement('img');img.src=p.image;img.alt=p.name;const text=document.createElement('div');const h=document.createElement('h3');h.textContent=p.name;const d=document.createElement('p');d.textContent='Size '+p.variants.find(v=>v.id===entry.id).o.join(' / ')+' · Quantity '+entry.quantity+' · '+money(p.price);const a=document.createElement('a');a.href=p.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='View original piece ↗';text.append(h,d,a);const remove=document.createElement('button');remove.textContent='×';remove.setAttribute('aria-label','Remove '+p.name);remove.onclick=()=>{bag=bag.filter(x=>x!==entry);save()};row.append(img,text,remove);box.append(row)});if(!bag.length){const p=document.createElement('p');p.className='bag-note';p.textContent='Your styling bag is empty. Choose a size beside a piece to save it.';box.append(p)}document.querySelector('#bag-total').textContent=bag.length?'Reference subtotal '+money(sum):'';document.querySelector('#export-bag').disabled=!bag.length}
function save(){try{localStorage.setItem('runway-styling-bag-v3',JSON.stringify(bag))}catch(e){}renderBag()}
let toastTimer;function add(ids){ids.forEach(id=>{const p=find(id);if(!p)return;const old=bag.find(x=>x.id===id);if(old)old.quantity=Math.min(20,old.quantity+1);else bag.push({id,quantity:1})});save();const t=document.querySelector('#bag-status');t.textContent=ids.length>1?'Look saved to your styling bag':'Piece saved to your styling bag';t.classList.add('is-on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('is-on'),2500)}
document.querySelector('#open-bag').onclick=()=>{renderBag();dialog.showModal()};document.querySelector('#close-bag').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
document.querySelector('#export-bag').onclick=()=>{const parts=['RUNWAY — STYLING SHORTLIST','Reference prices; no order or payment has been placed.','',...bag.map(e=>{const p=find(e.id);return p.name+' · Size '+p.variants.find(v=>v.id===e.id).o.join('/')+' · Quantity '+e.quantity+'\\n'+p.url})];const u=URL.createObjectURL(new Blob([parts.join('\\n\\n')],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download='runway-outfit-shortlist.txt';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
renderBag();
class RunwaySection extends HTMLElement{
connectedCallback(){
this.classList.add('rw--js','is-revealed','rw--still');this.i=0;this.pos=0;this.playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
this.stage=this.querySelector('[data-rw-stage]');this.actors=this.querySelector('[data-rw-actors]');this.heroes=[...this.querySelectorAll('[data-rw-hero]')];this.panels=[...this.querySelectorAll('[data-rw-panel]')];this.ticks=[...this.querySelectorAll('[data-rw-tick]')];
[...this.actors.children].forEach(e=>this.actors.append(e.cloneNode(true)));this.bodies=[...this.actors.children];
this.querySelectorAll('[data-model-image]').forEach(img=>{img.onload=()=>img.classList.add('is-decoded');if(img.complete)img.classList.add('is-decoded');else img.decode?.().then(()=>img.classList.add('is-decoded')).catch(()=>{})});
this.resize=new ResizeObserver(()=>this.measure());this.resize.observe(this);this.measure();this.select(0);
this.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.matches('[data-rw-next]'))this.select(this.i+1);if(b.matches('[data-rw-prev]'))this.select(this.i-1);if(b.matches('[data-rw-tick]'))this.select(+b.dataset.rwTick);if(b.matches('[data-rw-auto]')){this.playing=!this.playing;this.timer()}if(b.matches('[data-rw-go]')){const i=+b.dataset.rwGo;i===this.i?this.zoom():this.select(i)}if(b.matches('[data-rw-zoom]'))this.zoom();if(b.matches('[data-rw-zoom-close]'))this.closeZoom();if(b.matches('[data-rw-pin]')){this.stop();this.querySelectorAll('.is-hot').forEach(x=>x.classList.remove('is-hot'));b.classList.add('is-hot');const row=this.panels[this.i].querySelector('[data-rw-card="'+b.dataset.rwPin+'"]');row.classList.add('is-hot');row.scrollIntoView({behavior:'smooth',block:'nearest'})}
const card=b.closest('[data-rw-card]');if(b.matches('[data-rw-add]')&&card){this.stop();const p=card.querySelector('[data-rw-picker]');p.hidden=!p.hidden;b.setAttribute('aria-expanded',String(!p.hidden));card.classList.toggle('is-picking',!p.hidden)}
if(b.matches('[data-rw-pick-close]')){b.closest('[data-rw-picker]').hidden=true}
if(b.matches('[data-rw-confirm]')&&card)this.addCard(card);
if(b.matches('[data-rw-all]')){this.stop();const pending=[];this.panels[this.i].querySelectorAll('[data-rw-card]').forEach(c=>{if(c.classList.contains('is-added'))return;if(c.dataset.touched)this.addCard(c);else{pending.push(c.dataset.title);c.querySelector('[data-rw-picker]').hidden=false;c.classList.add('is-picking')}});this.panels[this.i].querySelector('[data-rw-msg]').textContent=pending.length?'Pick a size for: '+pending.join(', '):''}
};
this.onchange=e=>{const c=e.target.closest('[data-rw-card]');if(c)c.dataset.touched='1';this.stop()};
this.onkeydown=e=>{if(e.key==='ArrowRight')this.select(this.i+1);if(e.key==='ArrowLeft')this.select(this.i-1);if(e.key==='Escape')this.closeZoom()};
let down=null;this.stage.onpointerdown=e=>{down={x:e.clientX,y:e.clientY};};this.stage.onpointerup=e=>{if(!down)return;const dx=e.clientX-down.x;if(Math.abs(dx)>30)this.select(this.i+(dx<0?1:-1));down=null};this.stage.onwheel=e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&Math.abs(e.deltaX)>45){e.preventDefault();if(!this.lock){this.select(this.i+(e.deltaX>0?1:-1));this.lock=setTimeout(()=>this.lock=null,520)}}};
this.querySelector('[data-rw-lb-stage]').onclick=e=>{if(e.target.matches('[data-rw-lb-stage]'))this.closeZoom()};
this.timer()
}
measure(){const mobile=this.clientWidth<750;const vh=window.innerHeight;this.style.setProperty('--rw-frame-h',(mobile?vh*1.09:Math.max(380,vh-88))+'px');const W=this.stage.clientWidth,H=this.stage.clientHeight;this.modelH=Math.max(200,Math.round(mobile?H-42:(H-52)/1.08));this.stage.style.setProperty('--rw-model-h',this.modelH+'px');this.stage.style.setProperty('--rw-hx',mobile?'30%':'50%');this.stage.style.setProperty('--rw-hy',mobile?'22px':'34px');this.stage.style.setProperty('--rw-fs',mobile?'1':'1.08');this.render()}
render(){const W=this.stage.clientWidth,H=this.stage.clientHeight,m=W<750;this.bodies.forEach((b,a)=>{let k=((a-this.i)%12+12)%12;if(k>6)k-=12;let scale,x,bottom,blur,opacity;if(m){if(k<0)k+=12;scale=.76**k;x=W*(.3+.32*k);bottom=22+22*k;blur=Math.min(.9*k,3.2);opacity=k<4?Math.max(0,1-.13*k):0}else{const phi=k*Math.PI/6,z=.62*W*(1-Math.cos(phi)),p=1.65*W/(1.65*W+z);scale=p*(1+.08*Math.max(0,1-Math.abs(k)));x=W*.5+.62*W*Math.sin(phi)*p;bottom=H-(.36*H+(H-34-.36*H)*p);blur=Math.min(6.5,Math.abs(k)<=1?Math.abs(k)*1.8:1.8+(Math.abs(k)-1)*2);opacity=Math.max(0,Math.min(1,(Math.cos(phi)+.55)/.3))}if(k===0)opacity=0;Object.assign(b.style,{transform:'translate3d('+x+'px,'+(-bottom)+'px,0) translateX(-50%) scale('+scale+')',opacity:String(opacity),filter:'blur('+blur+'px)',zIndex:String(Math.round(scale*1000)),visibility:opacity?'visible':'hidden',transition:'transform 900ms cubic-bezier(.16,1,.3,1),opacity 700ms,filter 900ms'});b.removeAttribute('aria-hidden')})}
select(i){this.closeZoom();this.i=(i+6)%6;this.heroes.forEach((e,j)=>{e.classList.toggle('is-on',j===this.i);e.setAttribute('aria-hidden',String(j!==this.i))});this.panels.forEach((e,j)=>{e.hidden=j!==this.i;e.classList.toggle('is-in',j===this.i)});this.ticks.forEach((e,j)=>{e.setAttribute('aria-current',String(j===this.i));e.classList.toggle('is-past',j<this.i)});this.style.setProperty('--rw-progress',String((this.i+1)/6));this.querySelector('[data-rw-pieces]').textContent='3 pieces';this.querySelector('[data-rw-live]').textContent='Look '+(this.i+1)+': '+catalog.looks[this.i].name;this.render();this.timer()}
timer(){clearTimeout(this.timeout);this.classList.toggle('is-playing',this.playing);this.querySelector('[data-rw-auto]').setAttribute('aria-pressed',String(this.playing));this.ticks.forEach(t=>t.classList.remove('is-run'));if(this.playing){void this.offsetWidth;this.ticks[this.i].classList.add('is-run');this.timeout=setTimeout(()=>{if(!document.hidden&&!this.matches(':hover'))this.select(this.i+1);else this.timer()},5000)}}
stop(){this.playing=false;this.timer()}
addCard(c){if(c.classList.contains('is-added'))return;this.stop();const variants=JSON.parse(c.querySelector('[data-rw-variants]').textContent);const val=c.querySelector('input:checked').value;const v=variants.find(v=>v.o[0]===val);add([v.id]);c.dataset.touched='1';c.classList.add('is-added');c.classList.remove('is-picking');c.querySelector('[data-rw-picker]').hidden=true;const cards=[...this.panels[this.i].querySelectorAll('[data-rw-card]')];if(cards.every(c=>c.classList.contains('is-added')))this.panels[this.i].classList.add('is-complete')}
zoom(){this.stop();const lb=this.querySelector('[data-rw-lb]'),s=this.querySelector('[data-rw-lb-stage]');s.replaceChildren();const wrap=document.createElement('div');wrap.className='rw__lb-model';const fig=this.heroes[this.i].querySelector('.rw__figure').cloneNode(true);fig.querySelector('[data-rw-zoom]')?.remove();wrap.append(fig);s.append(wrap);this.classList.add('rw--zoom');lb.setAttribute('aria-hidden','false');wrap.style.setProperty('--rw-model-h',Math.max(160,Math.min(s.clientHeight,s.clientWidth/.5625))+'px');fig.querySelectorAll('[data-rw-pin]').forEach(p=>p.tabIndex=0);this.querySelector('[data-rw-lb-kicker]').textContent='Look '+String(this.i+1).padStart(2,'0');this.querySelector('[data-rw-lb-name]').textContent=catalog.looks[this.i].name;this.querySelector('[data-rw-zoom-close]').focus()}
closeZoom(){this.classList.remove('rw--zoom');this.querySelector('[data-rw-lb]')?.setAttribute('aria-hidden','true')}
disconnectedCallback(){clearTimeout(this.timeout);clearTimeout(this.lock);this.resize?.disconnect()}
}
customElements.define('runway-section',RunwaySection);
<\/script></body></html>`})))()}function j(e,t){return{breakpoints:[{hash:`72rtr7`}],description:`Six looks, styled head to toe. Explore the runway, isolate a look, and tap a pin to see the piece.`,elements:{},robots:`max-image-preview:large`,serializationId:`framer-3C5bK`,title:`Try the Look — Runway`,viewport:`width=1200`}}var M,N;function P(){return(P=e((()=>{M=1,N={exports:{metadataVersion:{type:`variable`,annotations:{framerContractVersion:`1`}},default:{type:`function`,annotations:{framerContractVersion:`1`}},__FramerMetadata__:{type:`variable`}}}})))()}var F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{c(),_(),f(),l(),A(),P(),F=S(O),I={},L=[],R=`framer-3C5bK`,z={WQLkyLRf1:`framer-v-72rtr7`},B=(e,t,n)=>e&&t?`position`:n,V=({value:e})=>h()?null:/*#__PURE__*/ o(`style`,{dangerouslySetInnerHTML:{__html:e},"data-framer-html-style":``}),H=({height:e,id:t,width:n,...r})=>({...r}),U=E(/* @__PURE__ */ s(function(e,s){let c=r(null),l=s??c;n();let{activeLocale:f,contentLocale:h,setLocale:_}=v();g();let{style:S,className:C,layoutId:E,variant:k,...A}=H(e),M=i(()=>j({},h),[h]);b(M);let[N,P]=y(k,I,!1),F=w(R),L=t(x)?.isLayoutTemplate,U=!!t(u)?.transition?.layout,W=B(L,U);return m({}),/*#__PURE__*/ o(x.Provider,{value:{activeVariantId:N,primaryVariantId:`WQLkyLRf1`,variantClassNames:z},children:/*#__PURE__*/ a(d,{id:E??`augiA20Il`,children:[/*#__PURE__*/ o(V,{value:`html body { background: rgb(255, 255, 255); }`}),/*#__PURE__*/ o(p.div,{...A,className:w(F,`framer-72rtr7`,C),ref:l,style:{...S},children:/*#__PURE__*/ o(D,{children:/*#__PURE__*/ o(T,{className:`framer-o5vdrg-container`,"data-framer-name":`Try the Look — Runway`,isAuthoredByUser:!0,layout:W,name:`Try the Look — Runway`,nodeId:`eYrrT2IJI`,scopeId:`augiA20Il`,children:/*#__PURE__*/ o(O,{height:`100%`,id:`eYrrT2IJI`,layoutId:`eYrrT2IJI`,name:`Try the Look — Runway`,style:{height:`100%`,width:`100%`},width:`100%`})})})}),/*#__PURE__*/ o(`div`,{id:`overlay`})]})})}),[`.framer-3C5bK.framer-lux5qc, .framer-3C5bK .framer-lux5qc { display: block; }`,`.framer-3C5bK.framer-72rtr7 { align-content: flex-start; align-items: flex-start; background-color: #ffffff; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,`.framer-3C5bK .framer-o5vdrg-container { flex: none; height: 100vh; position: relative; width: 100%; }`],`framer-3C5bK`),U.displayName=`Home`,U.defaultProps={height:800,width:1200},C(U,[{explicitInter:!0,fonts:[]},...F],{supportsExplicitInterCodegen:!0}),W={exports:{queryParamNames:{type:`variable`,annotations:{framerContractVersion:`1`}},Props:{type:`tsType`,annotations:{framerContractVersion:`1`}},default:{type:`reactComponent`,name:`FrameraugiA20Il`,slots:[],annotations:{framerLayoutTemplateFlowEffect:`true`,framerAcceptsLayoutTemplate:`true`,framerIntrinsicHeight:`800`,framerContractVersion:`1`,framerImmutableVariables:`true`,framerAutoSizeImages:`true`,framerResponsiveScreen:`true`,framerScrollSections:`false`,framerIntrinsicWidth:`1200`,framerCanvasComponentVariantDetails:`{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]}}}`,framerDisplayContentsDiv:`false`,framerColorSyntax:`true`,framerComponentViewportWidth:`true`}},__FramerMetadata__:{type:`variable`}}}})))()}async function K(e,t,n){let r=J[e],i=r?await r(t,n):void 0,a={bodyEnd:[],bodyStart:[],headEnd:[],headStart:[]};for(let t of q){if(t.pageIds&&!t.pageIds.has(e))continue;let n=t.code(i);n&&a[t.placement].push({...t,code:n})}return a}var q,J,Y,X;function Z(){return(Z=e((()=>{q=[],J={},Y={bodyEnd:[],bodyStart:[],headEnd:[],headStart:[]},X={exports:{snippetsSorting:{type:`variable`,annotations:{framerContractVersion:`1`}},getSnippets:{type:`function`,annotations:{framerContractVersion:`1`}},__FramerMetadata__:{type:`variable`}}}})))()}export{U as a,L as c,j as d,M as f,Y as i,N as l,K as n,W as o,Z as r,G as s,X as t,P as u};
//# sourceMappingURL=shared-lib.BFry2T6m.mjs.map