// Group B layouts: five page designs that share the editor's data with group A.
// Markup written here follows the Arca.live HTML guide: inline styles only,
// no flex/grid/gap/position/overflow/opacity/transform, table or inline-block
// for side-by-side parts, and decorative empty elements carry &nbsp;.
// Shared parts (cover photo, characters, story, comment) come from FogLogic/app.js.
(function(root){
  'use strict';
  const L=()=>root.FogLogic;
  const SERIF="'Noto Serif KR','Nanum Myeongjo','AppleMyungjo',Batang,serif";
  const SANS="'Pretendard','Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif";
  const MONO="'Consolas','Monaco','Courier New',monospace";
  const LATIN_SERIF="'Times New Roman',Georgia,"+SERIF;
  const LATIN_SANS="Arial,'Helvetica Neue',"+SANS;
  const VIDEO_SLOT='<!--fog-b-video-->';
  const HOME='https://fogandink.github.io/fog-and-ink/';

  const NAMES={news:'석간 특집',music:'라이너 노트',diary:'현장 수첩',cinema:'타이틀 시퀀스',journey:'탑승권'};

  const esc=value=>L().escapeHTML(String(value==null?'':value));
  const lines=value=>esc(value).replace(/\n/g,'<br>');
  const has=value=>String(value||'').trim().length>0;
  const tagsOf=draft=>String(draft.tags||'').split(/[,，]/).map(value=>value.trim().replace(/^#+/,'')).filter(Boolean).slice(0,30);
  const num=(value,min,max,fallback)=>L().characterImageValue(value,min,max,fallback);
  const hex=(value,fallback)=>L().colorHex(value,fallback||'#808080');
  const rgb=value=>{const h=hex(value).slice(1);return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16));};
  const mix=(a,b,ratio)=>{const x=rgb(a),y=rgb(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*ratio).toString(16).padStart(2,'0')).join('');};
  const rgba=(color,alpha)=>'rgba('+rgb(color).join(',')+','+alpha+')';
  const paper=t=>t.bg==='transparent'?(L().isDarkColor(t.ink)?'#ffffff':'#181818'):t.bg;
  const field=(o,key)=>o.preview?' data-b-field="'+key+'"':'';
  const titleFont=draft=>draft.bodyFont==='sans'?SANS:draft.bodyFont==='mono'?MONO:LATIN_SERIF;
  const bodyFamily=draft=>L().bodyFont(draft.bodyFont);
  const titleSize=draft=>num(draft.titleSize,20,160,48);
  const spacer=(style)=>'<div aria-hidden="true" style="'+style+'font-size:0;line-height:0;">&nbsp;</div>';
  const modelRows=draft=>[['Main Model',draft.mainModel,'mainModel'],['Sub Model',draft.secondaryModel,'secondaryModel'],['Prompt',draft.prompt,'prompt']];
  const hasModels=draft=>modelRows(draft).some(([,value])=>has(value));
  const hasFolio=draft=>['issue','location','date'].some(key=>has(draft[key]));
  const table=(cells,style='')=>'<table style="width:100%;border-collapse:collapse;border:0;margin:0;'+style+'"><tbody><tr style="border:0;">'+cells.join('')+'</tr></tbody></table>';
  const cell=(content,style)=>'<td style="border:0;padding:0;vertical-align:top;'+style+'">'+content+'</td>';
  function credit(draft,t,o,color){
    const name=String(draft.authorName||'').replace(/\s+/g,' ').trim().slice(0,60);
    const link='<a href="'+HOME+'" target="_blank" rel="noopener noreferrer" style="text-decoration:none;"><span style="color:'+color+';">FOG &amp; INK</span></a>';
    return link+(name||o.preview?'<span'+field(o,'authorName')+' style="color:'+color+';">'+(name?' | AUTHOR · '+esc(name):'')+'</span>':'');
  }
  function cover(image,draft){return image?L().coverPhotoHTML(image,draft):'';}

  /* ───────── A · 뉴스 → 석간 특집 ───────── */
  function news(draft,t,image,o){
    const ink=t.ink,muted=t.muted,line=t.line,acc=t.accent,ms=L().mastheadSettings(draft);
    const meta=[['issue',has(draft.issue)?'No. '+lines(draft.issue):''],['location',lines(draft.location)],['date',lines(draft.date)]].filter(([,v])=>v);
    const kicker=table([
      cell('<span style="font-family:'+LATIN_SANS+';font-size:10px;font-weight:700;letter-spacing:3px;color:'+ink+';">EVENING EDITION</span>','text-align:left;white-space:nowrap;padding:0 12px 0 0;'),
      cell(meta.map(([key,value])=>'<span'+field(o,key)+'>'+value+'</span>').join('<span style="color:'+line+';"> &nbsp;|&nbsp; </span>'),'text-align:right;font-family:'+LATIN_SERIF+';font-size:11px;line-height:1.7;color:'+muted+';overflow-wrap:anywhere;')
    ]);
    const masthead='<div'+field(o,'paperName')+' style="font-family:'+LATIN_SERIF+';font-size:'+ms.mastheadSize+'px;font-weight:900;font-style:normal;letter-spacing:-2px;line-height:'+ms.mastheadLineHeight+';text-align:left;margin:14px 0 0;color:'+ink+';overflow-wrap:anywhere;">'+lines(draft.paperName||'FOG & INK')+'</div>';
    const rule=spacer('display:block;height:0;margin:12px 0 0;padding:0;border:0;border-top:3px solid '+ink+';')+spacer('display:block;height:0;margin:2px 0 0;padding:0;border:0;border-top:1px solid '+ink+';');
    const label=has(draft.storyLabel)?'<div style="margin:0 0 12px;font-family:'+LATIN_SANS+';font-size:11px;font-weight:700;letter-spacing:2px;line-height:1.6;color:'+acc+';"><span aria-hidden="true" style="display:inline-block;width:26px;height:2px;margin:0 10px 0 0;vertical-align:middle;background-color:'+acc+';font-size:0;line-height:0;">&nbsp;</span><span'+field(o,'storyLabel')+'>'+lines(draft.storyLabel)+'</span></div>':'';
    const title='<div'+field(o,'title')+' style="font-family:'+titleFont(draft)+';font-size:'+titleSize(draft)+'px;font-weight:800;font-style:normal;line-height:1.28;letter-spacing:-1.2px;text-align:left;margin:0;color:'+ink+';overflow-wrap:anywhere;">'+lines(draft.title||'제목 없는 이야기')+'</div>';
    const deck=has(draft.subtitle)?'<div style="margin:16px 0 0;padding:2px 0 2px 14px;border:0;border-left:3px solid '+acc+';"><div'+field(o,'subtitle')+' style="font-family:'+SERIF+';font-size:15px;line-height:1.85;color:'+muted+';overflow-wrap:anywhere;">'+lines(draft.subtitle)+'</div></div>':'';
    const tags=tagsOf(draft),tagLine=tags.length?'<div'+field(o,'tags')+' style="margin:10px 0 0;font-family:'+LATIN_SANS+';font-size:11px;line-height:1.8;letter-spacing:.5px;color:'+muted+';text-align:right;overflow-wrap:anywhere;">'+tags.map(tag=>'#'+esc(tag)).join(' &nbsp;·&nbsp; ')+'</div>':'';
    const ruleWidth=num(draft.imageRuleWidth,0,24,4),photo=image?'<div style="margin:26px 0 0;">'+cover(image,draft)+'</div>'+tagLine+(ruleWidth>0?spacer('display:block;height:0;margin:12px 0 0;padding:0;border:0;border-top:'+ruleWidth+'px solid '+L().imageRuleColor(t,draft.imageRuleColor)+';'):''):tagLine;
    const models=hasModels(draft)?table(modelRows(draft).map(([label,value,key],index)=>cell('<div style="font-family:'+LATIN_SANS+';font-size:10px;font-weight:700;letter-spacing:1.5px;line-height:1.6;color:'+acc+';">'+label.toUpperCase()+'</div><div'+field(o,key)+' style="margin:4px 0 0;font-family:'+SANS+';font-size:13px;line-height:1.6;color:'+ink+';overflow-wrap:anywhere;">'+lines(String(value||'').trim()||'—')+'</div>','width:33.333%;padding:10px 12px 12px;border-top:2px solid '+ink+';border-bottom:1px solid '+line+';'+(index?'border-left:1px solid '+line+';':''))),'margin:28px 0 10px;'):'';
    const top=kicker+masthead+rule+VIDEO_SLOT+'<div style="margin:30px 0 0;">'+label+title+deck+'</div>'+photo+models;
    const footer='<div style="margin:36px 0 0;padding:12px 0 0;border:0;border-top:3px solid '+ink+';">'+table([
      cell(credit(draft,t,o,muted),'text-align:left;font-family:'+LATIN_SERIF+';font-size:11px;line-height:1.8;color:'+muted+';overflow-wrap:anywhere;'),
      cell('LATE EDITION · KEPT IN INK','text-align:right;font-family:'+LATIN_SANS+';font-size:9px;letter-spacing:2px;line-height:2;color:'+muted+';')
    ])+'</div>';
    return {frame:'border:0;border-top:6px solid '+ink+';border-radius:0;box-shadow:none;',top,footer,
      chapter:'font-family:'+titleFont(draft)+';font-size:21px;font-weight:700;font-style:normal;line-height:1.5;letter-spacing:-.4px;color:'+ink+';margin:0;border:0;border-left:4px solid '+acc+';padding-left:12px;overflow-wrap:anywhere;'};
  }

  /* ───────── B · 뮤직 → 라이너 노트 ───────── */
  function music(draft,t,image,o){
    const ink=t.ink,muted=t.muted,line=t.line,acc=t.accent,ms=L().mastheadSettings(draft),panel=draft.musicPanelBackground!==false,p=L().musicPanelTheme(t,draft);
    const header=table([
      cell('SIDE A','text-align:left;font-family:'+MONO+';font-size:11px;font-weight:700;letter-spacing:3px;line-height:1.6;color:'+acc+';'),
      cell('LINER NOTES','text-align:right;font-family:'+MONO+';font-size:11px;letter-spacing:3px;line-height:1.6;color:'+muted+';')
    ]);
    const masthead='<div'+field(o,'paperName')+' style="font-family:'+LATIN_SANS+';font-size:'+ms.mastheadSize+'px;font-weight:800;font-style:normal;letter-spacing:-2px;line-height:'+ms.mastheadLineHeight+';text-align:left;margin:10px 0 0;color:'+ink+';overflow-wrap:anywhere;">'+lines(draft.paperName||'FOG & INK')+'</div>';
    const meta=[['issue',has(draft.issue)?'SESSION '+lines(draft.issue):''],['location',lines(draft.location)],['date',lines(draft.date)]].filter(([,v])=>v);
    const metaLine=meta.length?'<div style="margin:8px 0 0;padding:0 0 14px;border:0;border-bottom:1px solid '+line+';font-family:'+MONO+';font-size:11px;line-height:1.8;color:'+muted+';overflow-wrap:anywhere;">'+meta.map(([key,value])=>'<span'+field(o,key)+'>'+value+'</span>').join(' / ')+'</div>':spacer('display:block;height:0;margin:14px 0 0;border:0;border-bottom:1px solid '+line+';');
    const shadow=rgba(p.accent,.35),art=image?'<div style="display:inline-block;vertical-align:top;width:100%;max-width:262px;box-sizing:border-box;padding:0 22px 18px 0;margin:0;"><div style="margin:0;padding:0;border:0;box-shadow:8px 8px 0 '+shadow+';border-radius:'+(draft.musicCoverRounded===false?'0':'12px')+';">'+cover(image,draft)+'</div></div>':'';
    const label=has(draft.storyLabel)?' &nbsp;—&nbsp; <span'+field(o,'storyLabel')+'>'+lines(draft.storyLabel)+'</span>':'';
    const tags=tagsOf(draft),tagHTML=tags.length?'<div'+field(o,'tags')+' style="margin:14px 0 0;line-height:1;">'+tags.map(tag=>'<span style="display:inline-block;margin:0 6px 6px 0;padding:4px 8px;border:1px solid '+p.line+';border-radius:2px;font-family:'+MONO+';font-size:11px;line-height:1.5;color:'+p.tagInk+';">'+esc(tag)+'</span>').join('')+'</div>':'';
    const bar=table([
      cell('01:24','width:1%;white-space:nowrap;padding:0 10px 0 0;vertical-align:middle;font-family:'+MONO+';font-size:10px;color:'+p.muted+';'),
      cell('<div style="display:block;height:4px;margin:0;padding:0;border:0;border-radius:2px;background-color:'+p.line+';font-size:0;line-height:0;"><div style="display:block;width:38%;height:4px;margin:0;padding:0;border:0;border-radius:2px;background-color:'+p.accent+';font-size:0;line-height:0;">&nbsp;</div></div>','vertical-align:middle;'),
      cell('03:52','width:1%;white-space:nowrap;padding:0 0 0 10px;vertical-align:middle;font-family:'+MONO+';font-size:10px;color:'+p.muted+';')
    ],'margin:22px 0 0;');
    const controls='<div style="margin:16px 0 0;line-height:40px;"><span style="font-family:'+MONO+';font-size:11px;color:'+p.muted+';vertical-align:middle;">&#9664;&#9664;</span><span style="display:inline-block;width:40px;height:40px;margin:0 14px;line-height:40px;text-align:center;vertical-align:middle;border-radius:50%;background-color:'+p.accent+';color:'+p.iconInk+';font-family:'+LATIN_SANS+';font-size:14px;">&#9654;</span><span style="font-family:'+MONO+';font-size:11px;color:'+p.muted+';vertical-align:middle;">&#9654;&#9654;</span><span style="display:inline-block;vertical-align:middle;margin:0 0 0 16px;line-height:1.5;"><span style="display:block;font-family:'+MONO+';font-size:9px;letter-spacing:2px;color:'+p.ink+';">NOW PLAYING</span><span style="display:block;font-family:'+SANS+';font-size:12px;color:'+p.muted+';">'+lines(draft.chapter||'A story to keep close.')+'</span></span></div>';
    const info='<div style="display:inline-block;vertical-align:top;width:100%;max-width:'+(image?360:620)+'px;margin:0;padding:0;text-align:left;"><div style="font-family:'+MONO+';font-size:11px;letter-spacing:2px;line-height:1.7;color:'+p.accent+';overflow-wrap:anywhere;">TRACK 01'+label+'</div><div'+field(o,'title')+' style="margin:8px 0 0;font-family:'+(draft.bodyFont==='serif'?LATIN_SANS:titleFont(draft))+';font-size:'+titleSize(draft)+'px;font-weight:800;font-style:normal;line-height:1.2;letter-spacing:-1.2px;color:'+p.ink+';overflow-wrap:anywhere;">'+lines(draft.title||'제목 없는 이야기')+'</div>'+(has(draft.subtitle)?'<div'+field(o,'subtitle')+' style="margin:10px 0 0;font-family:'+SANS+';font-size:14px;line-height:1.8;color:'+p.muted+';overflow-wrap:anywhere;">'+lines(draft.subtitle)+'</div>':'')+tagHTML+bar+controls+'</div>';
    const sleeve='<div style="display:block;margin:24px 0 0;padding:'+(panel?22:0)+'px;border:0;border-radius:'+(panel?6:0)+'px;background-color:'+(panel?L().musicPanelBackgroundColor(t,draft):'transparent')+';">'+art+info+'</div>';
    const models=hasModels(draft)?'<div style="margin:28px 0 10px;"><div style="padding:0 0 8px;border:0;border-bottom:1px solid '+line+';font-family:'+MONO+';font-size:11px;font-weight:700;letter-spacing:3px;color:'+acc+';">CREDITS</div>'+modelRows(draft).map(([label,value,key])=>table([
      cell(label,'width:110px;padding:9px 10px 9px 0;font-family:'+MONO+';font-size:11px;line-height:1.7;color:'+muted+';'),
      cell('<span'+field(o,key)+'>'+lines(String(value||'').trim()||'—')+'</span>','padding:9px 0;font-family:'+SANS+';font-size:13px;line-height:1.7;color:'+ink+';overflow-wrap:anywhere;')
    ],'border-bottom:1px dashed '+line+';')).join('')+'</div>':'';
    const footer='<div style="margin:34px 0 0;text-align:center;font-family:'+MONO+';font-size:10px;letter-spacing:2px;line-height:1.9;color:'+muted+';"><div>&#8471; '+credit(draft,t,o,muted)+'</div><div style="color:'+muted+';">PLAY IT AGAIN.</div></div>';
    return {frame:'border:1px solid '+line+';border-radius:4px;box-shadow:none;',top:header+masthead+metaLine+VIDEO_SLOT+sleeve+models,footer,
      chapter:'font-family:'+(draft.bodyFont==='serif'?SANS:bodyFamily(draft))+';font-size:20px;font-weight:800;font-style:normal;line-height:1.5;letter-spacing:-.4px;color:'+ink+';margin:0;overflow-wrap:anywhere;'};
  }

  /* ───────── C · 다이어리 → 현장 수첩 ───────── */
  function diary(draft,t,image,o){
    const ink=t.ink,muted=t.muted,line=t.line,acc=t.accent,P=paper(t),ms=L().mastheadSettings(draft),font=bodyFamily(draft),serifish=draft.bodyFont==='serif'?LATIN_SERIF:font;
    const stamp=hasFolio(draft)?'<div style="display:inline-block;margin:0;padding:6px 10px;border:2px solid '+acc+';border-radius:3px;text-align:center;line-height:1.5;color:'+acc+';">'+(has(draft.issue)?'<div'+field(o,'issue')+' style="font-family:'+LATIN_SANS+';font-size:9px;letter-spacing:2px;color:'+acc+';">No. '+lines(draft.issue)+'</div>':'')+(has(draft.date)?'<div'+field(o,'date')+' style="font-family:'+serifish+';font-size:13px;font-weight:700;color:'+acc+';">'+lines(draft.date)+'</div>':'')+(has(draft.location)?'<div'+field(o,'location')+' style="font-family:'+serifish+';font-size:10px;color:'+acc+';">'+lines(draft.location)+'</div>':'')+'</div>':'';
    const header=table([
      cell('<div style="font-family:'+LATIN_SANS+';font-size:10px;letter-spacing:3px;line-height:1.6;color:'+muted+';">DAY BOOK</div><div'+field(o,'paperName')+' style="margin:6px 0 0;font-family:'+LATIN_SERIF+';font-size:'+ms.mastheadSize+'px;font-weight:600;font-style:italic;letter-spacing:-1px;line-height:'+ms.mastheadLineHeight+';color:'+ink+';overflow-wrap:anywhere;">'+lines(draft.paperName||'FOG & INK')+'</div>','vertical-align:bottom;text-align:left;'),
      stamp?cell(stamp,'width:1%;white-space:nowrap;vertical-align:bottom;text-align:right;padding:0 0 0 14px;'):''
    ])+spacer('display:block;height:0;margin:16px 0 0;padding:0;border:0;border-top:1px solid '+line+';');
    const scale=num(draft.diaryPhotoScale,30,100,80),gap=num(draft.diaryPhotoGap,0,160,48),side=num(draft.diaryPhotoSideGap,0,80,12),frameColor=L().diaryPhotoFrameColor(t,draft),border=draft.diaryPhotoBorder===false?'0':'1px solid '+line;
    const photo=image?'<div style="margin:30px 0 0;text-align:center;font-size:0;line-height:0;"><div aria-hidden="true" style="display:inline-block;width:96px;height:22px;margin:0 0 -12px;vertical-align:top;background-color:'+rgba(mix(P,acc,.5),.55)+';font-size:0;line-height:0;">&nbsp;</div><div style="display:block;width:'+scale+'%;box-sizing:border-box;margin:0 auto;padding:'+side+'px '+side+'px '+gap+'px;border:'+border+';background-color:'+frameColor+';box-shadow:0 8px 18px rgba(0,0,0,.16);text-align:left;">'+cover(image,draft)+'</div></div>':'';
    const label=has(draft.storyLabel)?'<div style="margin:0 0 10px;font-family:'+serifish+';font-size:13px;font-style:italic;line-height:1.7;color:'+acc+';">— <span'+field(o,'storyLabel')+'>'+lines(draft.storyLabel)+'</span></div>':'';
    const title='<div'+field(o,'title')+' style="font-family:'+(draft.bodyFont==='serif'?SERIF:font)+';font-size:'+titleSize(draft)+'px;font-weight:700;font-style:normal;line-height:1.4;letter-spacing:-.8px;margin:0;color:'+ink+';overflow-wrap:anywhere;"><span style="background:linear-gradient(180deg,rgba(0,0,0,0) 62%,'+rgba(acc,.22)+' 62%);">'+lines(draft.title||'제목 없는 이야기')+'</span></div>';
    const tags=tagsOf(draft);
    const meta=(has(draft.subtitle)?'<div'+field(o,'subtitle')+' style="margin:12px 0 0;font-family:'+font+';font-size:14px;font-style:italic;line-height:1.9;color:'+muted+';overflow-wrap:anywhere;">'+lines(draft.subtitle)+'</div>':'')+(tags.length?'<div'+field(o,'tags')+' style="margin:10px 0 0;font-family:'+font+';font-size:11px;line-height:1.8;color:'+muted+';overflow-wrap:anywhere;">'+tags.map(tag=>'#'+esc(tag)).join(' &nbsp; ')+'</div>':'');
    const models=hasModels(draft)?'<div style="margin:26px 0 8px;padding:12px 16px;border:1px dashed '+line+';border-radius:3px;">'+modelRows(draft).map(([label,value,key])=>'<div style="margin:0;padding:3px 0;font-size:13px;line-height:1.7;overflow-wrap:anywhere;"><span style="display:inline-block;min-width:88px;vertical-align:top;font-family:'+serifish+';font-size:12px;font-style:italic;color:'+acc+';">'+label+'</span><span'+field(o,key)+' style="font-family:'+font+';color:'+ink+';">'+lines(String(value||'').trim()||'—')+'</span></div>').join('')+'</div>':'';
    const footer='<div style="margin:40px 0 0;text-align:right;"><div style="font-family:'+serifish+';font-size:14px;font-style:italic;line-height:1.8;color:'+ink+';">— <span'+field(o,'authorName')+'>'+(has(draft.authorName)?esc(String(draft.authorName).replace(/\s+/g,' ').trim().slice(0,60)):'see you tomorrow')+'</span></div><div style="margin:4px 0 0;font-family:'+LATIN_SANS+';font-size:9px;letter-spacing:2px;line-height:1.8;color:'+muted+';"><a href="'+HOME+'" target="_blank" rel="noopener noreferrer" style="text-decoration:none;"><span style="color:'+muted+';">FOG &amp; INK</span></a></div></div>';
    const pad=num(draft.paperPadding,0,200,32),left=Math.max(pad,52);
    return {frame:'border:0;border-radius:0;padding-left:'+left+'px;box-shadow:inset 34px 0 0 '+P+',inset 36px 0 0 '+rgba(acc,.45)+';',top:header+VIDEO_SLOT+photo+'<div style="margin:28px 0 0;">'+label+title+'</div>'+meta+models,footer,
      chapter:'font-family:'+(draft.bodyFont==='serif'?SERIF:font)+';font-size:19px;font-weight:700;font-style:normal;line-height:1.7;color:'+ink+';margin:0;border:0;border-bottom:1px dashed '+line+';padding-bottom:6px;overflow-wrap:anywhere;'};
  }

  /* ───────── D · 시네마 → 타이틀 시퀀스 ───────── */
  function cinema(draft,t,image,o){
    const ink=t.ink,muted=t.muted,line=t.line,acc=t.accent,ms=L().mastheadSettings(draft),align=['left','center','right'].includes(draft.cinemaMastheadAlign)?draft.cinemaMastheadAlign:'center',poster=L().cinemaPosterSize(draft);
    const kicker='<div style="font-family:'+LATIN_SANS+';font-size:10px;letter-spacing:4px;line-height:1.8;text-align:'+align+';color:'+muted+';">A FOG &amp; INK PICTURE</div>';
    const masthead='<div'+field(o,'paperName')+' style="margin:10px 0 0;font-family:'+LATIN_SERIF+';font-size:'+ms.mastheadSize+'px;font-weight:600;font-style:normal;letter-spacing:3px;line-height:'+ms.mastheadLineHeight+';text-align:'+align+';color:'+ink+';overflow-wrap:anywhere;">'+lines(draft.paperName||'FOG & INK')+'</div>';
    const meta=[['issue',has(draft.issue)?'PROGRAMME '+lines(draft.issue):''],['location',lines(draft.location)],['date',lines(draft.date)]].filter(([,v])=>v);
    const folio=meta.length?'<div style="margin:16px 0 0;padding:8px 0;border:0;border-top:1px solid '+line+';border-bottom:1px solid '+line+';font-family:'+LATIN_SERIF+';font-size:11px;letter-spacing:1px;line-height:1.8;text-align:center;color:'+muted+';overflow-wrap:anywhere;">'+meta.map(([key,value])=>'<span'+field(o,key)+'>'+value+'</span>').join(' &nbsp;·&nbsp; ')+'</div>':'';
    const art=image?'<div style="margin:34px 0 0;text-align:center;"><div style="display:inline-block;width:100%;max-width:'+(poster.width+18)+'px;box-sizing:border-box;margin:0;padding:8px;border:1px solid '+line+';box-shadow:0 14px 30px rgba(0,0,0,.25);text-align:left;">'+cover(image,draft)+'</div></div>':'';
    const ornament='<div aria-hidden="true" style="margin:18px 0 0;text-align:center;line-height:1;font-size:0;"><span style="display:inline-block;width:44px;height:0;vertical-align:middle;border-top:1px solid '+line+';font-size:0;line-height:0;">&nbsp;</span><span style="display:inline-block;margin:0 12px;vertical-align:middle;font-family:'+LATIN_SERIF+';font-size:11px;color:'+acc+';">&#10022;</span><span style="display:inline-block;width:44px;height:0;vertical-align:middle;border-top:1px solid '+line+';font-size:0;line-height:0;">&nbsp;</span></div>';
    const tags=tagsOf(draft);
    const credits='<div style="margin:32px 0 0;text-align:center;">'+(has(draft.storyLabel)?'<div'+field(o,'storyLabel')+' style="margin:0 0 12px;font-family:'+LATIN_SANS+';font-size:11px;letter-spacing:4px;line-height:1.7;color:'+acc+';overflow-wrap:anywhere;">'+lines(draft.storyLabel)+'</div>':'')+'<div'+field(o,'title')+' style="font-family:'+titleFont(draft)+';font-size:'+titleSize(draft)+'px;font-weight:700;font-style:normal;line-height:1.25;letter-spacing:-1px;text-align:center;margin:0;color:'+ink+';overflow-wrap:anywhere;">'+lines(draft.title||'제목 없는 이야기')+'</div>'+(has(draft.subtitle)?'<div'+field(o,'subtitle')+' style="margin:12px 0 0;font-family:'+LATIN_SERIF+';font-size:15px;font-style:italic;line-height:1.8;color:'+muted+';overflow-wrap:anywhere;">'+lines(draft.subtitle)+'</div>':'')+ornament+(has(draft.filmSynopsis)?'<div'+field(o,'filmSynopsis')+' style="max-width:540px;margin:18px auto 0;font-family:'+bodyFamily(draft)+';font-size:14px;line-height:2;color:'+ink+';overflow-wrap:anywhere;">'+lines(draft.filmSynopsis)+'</div>':'')+(tags.length?'<div'+field(o,'tags')+' style="margin:16px 0 0;font-family:'+LATIN_SANS+';font-size:10px;letter-spacing:2px;line-height:1.8;color:'+muted+';overflow-wrap:anywhere;">'+tags.map(tag=>'#'+esc(tag)).join(' &nbsp; ')+'</div>':'')+'</div>';
    const models=hasModels(draft)?'<div style="margin:32px 0 10px;"><div style="font-family:'+LATIN_SANS+';font-size:10px;letter-spacing:4px;line-height:1.8;text-align:center;color:'+muted+';">CREDITS</div>'+modelRows(draft).map(([label,value,key])=>table([
      cell(label.toUpperCase(),'width:50%;padding:5px 14px 5px 0;text-align:right;font-family:'+LATIN_SANS+';font-size:10px;letter-spacing:2px;line-height:2;color:'+muted+';'),
      cell('<span'+field(o,key)+'>'+lines(String(value||'').trim()||'—')+'</span>','width:50%;padding:5px 0 5px 14px;text-align:left;font-family:'+bodyFamily(draft)+';font-size:14px;line-height:1.7;color:'+ink+';overflow-wrap:anywhere;')
    ])).join('')+'</div>':'';
    const footer='<div style="margin:44px 0 0;text-align:center;"><div style="font-family:'+LATIN_SERIF+';font-size:22px;letter-spacing:10px;line-height:1.6;color:'+ink+';">THE END</div><div style="margin:8px 0 0;font-family:'+LATIN_SANS+';font-size:10px;letter-spacing:1.5px;line-height:1.8;color:'+muted+';">'+credit(draft,t,o,muted)+'</div></div>';
    return {frame:'border:0;border-top:16px solid '+ink+';border-bottom:16px solid '+ink+';border-radius:0;box-shadow:none;',top:kicker+masthead+folio+VIDEO_SLOT+art+credits+models,footer,
      chapter:'font-family:'+titleFont(draft)+';font-size:20px;font-weight:600;font-style:normal;line-height:1.6;letter-spacing:1px;text-align:center;color:'+ink+';margin:0;overflow-wrap:anywhere;'};
  }

  /* ───────── E · 여정 → 탑승권 ───────── */
  function journey(draft,t,image,o){
    const ink=t.ink,muted=t.muted,line=t.line,acc=t.accent,P=paper(t),size=num(draft.journeyMastheadSize,12,100,18),lh=L().mastheadSettings(draft).mastheadLineHeight;
    const carrier=table([
      cell('<div'+field(o,'paperName')+' style="font-family:'+LATIN_SERIF+';font-size:'+size+'px;font-weight:600;line-height:'+lh+';letter-spacing:.5px;color:'+ink+';overflow-wrap:anywhere;">'+(has(draft.paperName)?lines(draft.paperName):'&nbsp;')+'</div>','vertical-align:middle;text-align:left;padding:14px 18px;'),
      cell('BOARDING PASS','width:1%;white-space:nowrap;vertical-align:middle;text-align:right;padding:14px 18px;font-family:'+LATIN_SANS+';font-size:10px;font-weight:700;letter-spacing:3px;color:'+acc+';')
    ],'border-bottom:2px dashed '+line+';');
    const route='<div aria-hidden="true" style="margin:18px 0 0;">'+table([
      cell('&#9679;','width:1%;vertical-align:middle;padding:0 8px 0 0;font-family:'+LATIN_SANS+';font-size:12px;line-height:1;color:'+acc+';'),
      cell('<div style="display:block;height:0;margin:0;padding:0;border:0;border-top:2px dotted '+line+';font-size:0;line-height:0;">&nbsp;</div>','vertical-align:middle;'),
      cell('&#9675;','width:1%;vertical-align:middle;padding:0 0 0 8px;font-family:'+LATIN_SANS+';font-size:12px;line-height:1;color:'+acc+';')
    ])+'</div>';
    const body='<div style="padding:20px 18px 22px;">'+(has(draft.storyLabel)?'<div style="margin:0 0 10px;font-family:'+LATIN_SANS+';font-size:10px;letter-spacing:3px;line-height:1.7;color:'+muted+';">ROUTE &nbsp;<span'+field(o,'storyLabel')+' style="color:'+acc+';letter-spacing:1px;">'+lines(draft.storyLabel)+'</span></div>':'')+'<div'+field(o,'title')+' style="font-family:'+titleFont(draft)+';font-size:'+titleSize(draft)+'px;font-weight:700;font-style:normal;line-height:1.25;letter-spacing:-1px;margin:0;color:'+ink+';overflow-wrap:anywhere;">'+lines(draft.title||'제목 없는 이야기')+'</div>'+(has(draft.subtitle)?'<div'+field(o,'subtitle')+' style="margin:10px 0 0;font-family:'+bodyFamily(draft)+';font-size:14px;line-height:1.8;color:'+muted+';overflow-wrap:anywhere;">'+lines(draft.subtitle)+'</div>':'')+route+'</div>';
    const stubCell=(label,key,value,index)=>cell('<div style="font-family:'+LATIN_SANS+';font-size:9px;letter-spacing:2px;line-height:1.7;color:'+muted+';">'+label+'</div><div'+field(o,key)+' style="margin:2px 0 0;font-family:'+bodyFamily(draft)+';font-size:13px;font-weight:700;line-height:1.6;color:'+ink+';overflow-wrap:anywhere;">'+(value||'—')+'</div>','width:33.333%;padding:12px 18px;'+(index?'border-left:2px dashed '+line+';':''));
    const stub=hasFolio(draft)?table([stubCell('DATE','date',lines(draft.date),0),stubCell('PLACE','location',lines(draft.location),1),stubCell('LOG No.','issue',lines(draft.issue),2)],'border-top:2px dashed '+line+';'):'';
    const ticket='<div style="margin:0;padding:0;border:1px solid '+mix(P,ink,.55)+';border-radius:10px;background-color:'+mix(P,acc,.06)+';">'+carrier+body+stub+'</div>';
    const photo=image?'<div style="margin:22px 0 0;">'+cover(image,draft)+'</div>':'';
    const tags=tagsOf(draft);
    const notes=(has(draft.filmSynopsis)?'<div'+field(o,'filmSynopsis')+' style="max-width:540px;margin:22px auto 0;font-family:'+bodyFamily(draft)+';font-size:14px;line-height:2;text-align:center;color:'+ink+';overflow-wrap:anywhere;">'+lines(draft.filmSynopsis)+'</div>':'')+(tags.length?'<div'+field(o,'tags')+' style="margin:14px 0 0;font-family:'+LATIN_SANS+';font-size:11px;letter-spacing:.5px;line-height:1.8;text-align:center;color:'+muted+';overflow-wrap:anywhere;">'+tags.map(tag=>'#'+esc(tag)).join(' &nbsp; ')+'</div>':'');
    const models=hasModels(draft)?table(modelRows(draft).map(([label,value,key],index)=>cell('<div style="font-family:'+LATIN_SANS+';font-size:9px;letter-spacing:2px;line-height:1.7;color:'+muted+';">'+label.toUpperCase()+'</div><div'+field(o,key)+' style="margin:2px 0 0;font-family:'+SANS+';font-size:13px;line-height:1.6;color:'+ink+';overflow-wrap:anywhere;">'+lines(String(value||'').trim()||'—')+'</div>','width:33.333%;padding:10px 12px;'+(index?'border-left:1px dashed '+line+';':''))),'margin:26px 0 10px;border-top:1px solid '+line+';border-bottom:1px solid '+line+';'):'';
    const footer='<div style="margin:40px 0 0;padding:14px 0 0;border:0;border-top:2px dashed '+line+';">'+table([
      cell('END OF LOG','text-align:left;white-space:nowrap;padding:0 12px 0 0;font-family:'+LATIN_SANS+';font-size:10px;letter-spacing:3px;line-height:1.8;color:'+muted+';'),
      cell(credit(draft,t,o,muted),'text-align:right;font-family:'+LATIN_SERIF+';font-size:11px;line-height:1.8;color:'+muted+';overflow-wrap:anywhere;')
    ])+'</div>';
    return {frame:'border:0;border-radius:0;box-shadow:none;',top:ticket+VIDEO_SLOT+photo+notes+models,footer,
      chapter:'font-family:'+titleFont(draft)+';font-size:19px;font-weight:600;font-style:normal;line-height:1.7;color:'+ink+';margin:0;overflow-wrap:anywhere;'};
  }

  const DESIGNS={news,music,diary,cinema,journey};
  function pieces(draft,t,image,options={}){
    const design=DESIGNS[draft.layoutType]||news,o={preview:!!options.preview};
    const result=design(draft,t,image,o);
    result.top=result.top.replace(VIDEO_SLOT,o.preview?'<div data-b-slot="video"></div>':(options.video||''));
    return result;
  }
  function frameStyle(draft,t,extra){
    return 'display:block;width:100%;max-width:'+draft.paperWidth+'px;margin:0 auto;padding:'+draft.paperPadding+'px;box-sizing:border-box;background-color:'+t.bg+';color:'+t.ink+';font-family:'+bodyFamily(draft)+';'+extra;
  }
  function pageHTML(draft,t,image,parts={}){
    const p=pieces(draft,t,image,{video:parts.video});
    return '<div style="'+frameStyle(draft,t,p.frame)+'">'+p.top+(parts.characters||'')+(parts.story||'')+(parts.additional||'')+(parts.comment||'')+p.footer+'</div>';
  }
  function chapterTitleStyle(draft,t){return (DESIGNS[draft.layoutType]||news)(draft,t,'',{preview:false}).chapter;}
  function chapterLabelHTML(draft,titleHTML,number,t){
    if(draft.layoutType!=='journey')return titleHTML;
    return '<span aria-hidden="true" style="display:inline-block;margin:0 10px 0 0;padding:1px 7px;vertical-align:middle;border:1px solid '+t.accent+';border-radius:3px;font-family:'+LATIN_SANS+';font-size:10px;font-weight:700;font-style:normal;letter-spacing:2px;line-height:1.8;color:'+t.accent+';">LEG '+String(number).padStart(2,'0')+'</span>'+titleHTML;
  }
  const api={NAMES,pieces,pageHTML,frameStyle,chapterTitleStyle,chapterLabelHTML};
  root.FogLayoutsB=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
