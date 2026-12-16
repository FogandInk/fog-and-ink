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

  const NAMES={news:'석간 신문',music:'음악회 프로그램',diary:'개인 일지',cinema:'극장 플레이빌',journey:'여행 일지',plate:'표본 도록',theatre:'연극 프로그램',casefile:'사건 기록부',envelope:'봉투 서신',starchart:'천문 관측일지'};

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

  /* Victorian vocabulary shared by all five group B pages: centred serif type,
     hairline and double rules, small capitals, fleurons. No panels, shadows or radii. */
  const caps=(size,color,extra='')=>'font-family:'+LATIN_SERIF+';font-size:'+size+'px;font-weight:400;font-style:normal;letter-spacing:2px;line-height:1.8;color:'+color+';'+extra;
  const hair=(t,margin)=>spacer('display:block;height:0;margin:'+margin+';padding:0;border:0;border-top:1px solid '+t.line+';');
  const double=(t,margin)=>'<div aria-hidden="true" style="margin:'+margin+';padding:0;border:0;">'+spacer('display:block;height:0;margin:0;padding:0;border:0;border-top:2px solid '+t.line+';')+spacer('display:block;height:0;margin:2px 0 0;padding:0;border:0;border-top:1px solid '+t.line+';')+'</div>';
  const motto=(t,text,margin='6px 0 0')=>'<div style="margin:'+margin+';text-align:center;font-family:'+LATIN_SERIF+';font-size:12px;font-style:italic;letter-spacing:.5px;line-height:1.8;color:'+t.muted+';">'+text+'</div>';
  const contentWidth=draft=>num(draft.paperWidth,650,900,750)-2*num(draft.paperPadding,0,40,26);
  /* Photo beside text on wide screens, stacked on phones: two inline-blocks whose
     max-widths add up to the column, so they wrap instead of squeezing (no flex). */
  function besides(art,track,artWidth,artFirst,width,margin,gap=28){
    if(!art)return '<div style="margin:'+margin+';">'+track+'</div>';
    const room=Math.max(200,width-artWidth-gap-8);
    const box=(content,max,pad)=>'<div style="display:inline-block;vertical-align:middle;width:100%;max-width:'+(max+(pad?gap:0))+'px;box-sizing:border-box;margin:0;padding:8px '+(pad?gap:0)+'px 8px 0;text-align:left;">'+content+'</div>';
    return '<div style="margin:'+margin+';text-align:center;">'+(artFirst?box(art,artWidth,true)+box(track,room,false):box(track,room,true)+box(art,artWidth,false))+'</div>';
  }
  function fleuron(t,glyph='&#10086;',margin='16px 0 0'){
    const rule='display:inline-block;width:56px;height:0;vertical-align:middle;margin:0;padding:0;border:0;border-top:1px solid '+t.line+';font-size:0;line-height:0;';
    return '<div aria-hidden="true" style="margin:'+margin+';text-align:center;font-size:0;line-height:1;"><span style="'+rule+'">&nbsp;</span><span style="display:inline-block;margin:0 12px;vertical-align:middle;font-family:'+LATIN_SERIF+';font-size:13px;line-height:1;color:'+t.accent+';">'+glyph+'</span><span style="'+rule+'">&nbsp;</span></div>';
  }
  function headline(draft,t,o,align='center',margin='26px 0 0'){
    const tags=tagsOf(draft);
    return '<div style="margin:'+margin+';text-align:'+align+';">'+(has(draft.storyLabel)?'<div'+field(o,'storyLabel')+' style="margin:0 0 10px;'+caps(10,t.muted,'overflow-wrap:anywhere;')+'">'+lines(draft.storyLabel)+'</div>':'')+'<div'+field(o,'title')+' style="font-family:'+titleFont(draft)+';font-size:'+titleSize(draft)+'px;font-weight:600;font-style:normal;line-height:1.35;letter-spacing:-1px;margin:0;color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.title||'제목 없는 이야기')+'</div>'+(has(draft.subtitle)?'<div'+field(o,'subtitle')+' style="margin:12px 0 0;font-family:'+LATIN_SERIF+';font-size:15px;font-style:italic;line-height:1.85;color:'+t.muted+';overflow-wrap:anywhere;">'+lines(draft.subtitle)+'</div>':'')+(tags.length?'<div'+field(o,'tags')+' style="margin:12px 0 0;'+caps(10,t.muted,'letter-spacing:1px;overflow-wrap:anywhere;')+'">'+tags.map(tag=>esc(tag)).join(' &nbsp;·&nbsp; ')+'</div>':'')+'</div>';
  }
  const framed=(image,draft,t,margin='24px 0 0')=>image?'<div style="margin:'+margin+';'+(draft.bPhotoFrame===true?'padding:4px;border:1px solid '+t.line+';':'padding:0;border:0;')+'">'+cover(image,draft)+'</div>':'';
  function columns(draft,t,o,margin='26px 0 10px',plain=false){
    if(!hasModels(draft))return '';
    if(plain)return table(modelRows(draft).map(([label,value,key])=>cell('<div style="font-family:Arial,sans-serif;font-size:11px;font-weight:bold;line-height:1.9;color:'+t.accent+';white-space:nowrap;">'+label+'</div><div'+field(o,key)+' style="font-family:Arial,sans-serif;font-size:11px;line-height:1.9;color:'+t.ink+';overflow-wrap:anywhere;">'+lines(String(value||'').trim()||'—')+'</div>','width:33.333%;padding:14px 8px;text-align:center;')),'margin:'+margin+';border-top:1px solid '+t.line+';border-bottom:1px solid '+t.line+';');
    return table(modelRows(draft).map(([label,value,key],index)=>cell('<div style="'+caps(9,t.accent)+'">'+label.toUpperCase()+'</div><div'+field(o,key)+' style="margin:2px 0 0;font-family:'+LATIN_SERIF+';font-size:13px;line-height:1.7;color:'+t.ink+';overflow-wrap:anywhere;">'+lines(String(value||'').trim()||'—')+'</div>','width:33.333%;padding:10px 10px;text-align:center;'+(index?'border-left:1px solid '+t.line+';':''))),'margin:'+margin+';border-top:1px solid '+t.line+';border-bottom:1px solid '+t.line+';');
  }
  /* A comment block already ends with its own padding, so the footer sits closer after it. */
  const footGap=draft=>draft.commentEnabled!==false&&String(draft.comment||'').trim()?8:38;
  function finis(draft,t,o,word){
    if(word.includes('{LINK}')){
      const name=String(draft.authorName||'').replace(/\s+/g,' ').trim().slice(0,60);
      const link='<a href="'+HOME+'" target="_blank" rel="noopener noreferrer" style="text-decoration:none;"><span style="'+caps(10,t.accent,'letter-spacing:4px;')+'">FOG &amp; INK</span></a>';
      return '<div style="margin:'+footGap(draft)+'px 0 0;text-align:center;">'+double(t,'0 0 14px')+'<div style="'+caps(10,t.muted,'letter-spacing:4px;')+'">'+word.replace('{LINK}',link)+'</div>'+(name||o.preview?'<div'+field(o,'authorName')+' style="margin:4px 0 0;font-family:'+LATIN_SERIF+';font-size:10px;letter-spacing:.5px;line-height:1.8;color:'+t.muted+';overflow-wrap:anywhere;">'+(name?'AUTHOR · '+esc(name):'')+'</div>':'')+'</div>';
    }
    return '<div style="margin:'+footGap(draft)+'px 0 0;text-align:center;">'+double(t,'0 0 14px')+'<div style="'+caps(10,t.muted,'letter-spacing:4px;')+'">'+word+'</div><div style="margin:4px 0 0;font-family:'+LATIN_SERIF+';font-size:10px;letter-spacing:.5px;line-height:1.8;color:'+t.muted+';overflow-wrap:anywhere;">'+credit(draft,t,o,t.muted)+'</div></div>';
  }
  const metaParts=(draft,o,issuePrefix)=>[['issue',has(draft.issue)?issuePrefix+lines(draft.issue):''],['location',lines(draft.location)],['date',lines(draft.date)]].filter(([,v])=>v).map(([key,value])=>'<span'+field(o,key)+'>'+value+'</span>');
  const PLAIN='border:0;border-radius:0;box-shadow:none;';
  function roman(number){
    let out='',rest=number;
    for(const [value,mark] of [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']])while(rest>=value){out+=mark;rest-=value;}
    return out;
  }

  /* ───────── A · 뉴스 → 석간 신문 ───────── */
  function news(draft,t,image,o){
    const ms=L().mastheadSettings(draft),ear=(content)=>'<span style="display:inline-block;padding:4px 8px;border:1px solid '+t.line+';'+caps(9,t.muted,'letter-spacing:1.5px;line-height:1.6;')+'">'+content+'</span>';
    const ears=table([
      cell(ear(has(draft.issue)?'No. <span'+field(o,'issue')+'>'+lines(draft.issue)+'</span>':'VOL. I'),'text-align:left;'),
      cell(ear('PRICE ONE PENNY'),'text-align:right;')
    ]);
    const masthead='<div'+field(o,'paperName')+' style="margin:12px 0 0;font-family:'+LATIN_SERIF+';font-size:'+ms.mastheadSize+'px;font-weight:700;font-style:normal;letter-spacing:-1.5px;line-height:'+ms.mastheadLineHeight+';text-align:center;color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.paperName||'FOG & INK')+'</div>';
    const dateline=motto(t,'Being a Faithful Record of Stories, Real &amp; Imagined')+double(t,'12px 0 0')+table([
      cell('<span'+field(o,'location')+'>'+(has(draft.location)?lines(draft.location):'&nbsp;')+'</span>','width:33.333%;text-align:left;padding:7px 0;'+caps(10,t.ink,'letter-spacing:1px;overflow-wrap:anywhere;')),
      cell('EVENING EDITION','width:33.334%;text-align:center;padding:7px 0;'+caps(10,t.ink)),
      cell('<span'+field(o,'date')+'>'+(has(draft.date)?lines(draft.date):'&nbsp;')+'</span>','width:33.333%;text-align:right;padding:7px 0;'+caps(10,t.ink,'letter-spacing:1px;overflow-wrap:anywhere;'))
    ])+hair(t,'0');
    const top=ears+masthead+dateline+VIDEO_SLOT+headline(draft,t,o,'center','28px 0 0')+fleuron(t)+framed(image,draft,t)+columns(draft,t,o,'26px 0 10px',true);
    return {frame:PLAIN,top,footer:finis(draft,t,o,'PRINTED &amp; PUBLISHED BY {LINK}'),
      chapter:'font-family:'+titleFont(draft)+';font-size:22px;font-weight:600;font-style:normal;line-height:1.5;letter-spacing:.3px;text-align:center;color:'+t.ink+';margin:0;overflow-wrap:anywhere;'};
  }

  /* ───────── B · 뮤직 → 음악회 프로그램 ───────── */
  function music(draft,t,image,o){
    const ms=L().mastheadSettings(draft),meta=metaParts(draft,o,'No. '),p=L().musicPanelTheme(t,draft),tags=tagsOf(draft);
    const header='<div style="text-align:center;'+caps(10,t.muted,'letter-spacing:4px;')+'">THE LISTENING ROOM</div><div'+field(o,'paperName')+' style="margin:6px 0 0;font-family:'+LATIN_SERIF+';font-size:'+ms.mastheadSize+'px;font-weight:600;font-style:normal;letter-spacing:-1px;line-height:'+ms.mastheadLineHeight+';text-align:center;color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.paperName||'FOG & INK')+'</div>'+motto(t,'An Evening&#39;s Recital of Words &amp; Music')+double(t,'12px 0 0')+(meta.length?'<div style="padding:7px 0;text-align:center;'+caps(10,t.ink,'letter-spacing:1.5px;overflow-wrap:anywhere;')+'">'+meta.join(' &nbsp;·&nbsp; ')+'</div>'+hair(t,'0'):'');
    const pad=22,inner=contentWidth(draft)-2*pad,artWidth=Math.min(290,Math.round(inner*.44)),soft=draft.musicCoverRounded!==false;
    const art=cover(image,draft);
    const rule=(width,size,color)=>cell(spacer('display:block;height:0;margin:0;padding:0;border:0;border-top:'+size+'px solid '+color+';'),'width:'+width+';vertical-align:middle;');
    const track=(has(draft.storyLabel)?'<div'+field(o,'storyLabel')+' style="font-family:'+LATIN_SERIF+';font-size:13px;font-style:italic;line-height:1.6;color:'+p.accent+';overflow-wrap:anywhere;">'+lines(draft.storyLabel)+'</div>':'')
      +'<div'+field(o,'title')+' style="margin:6px 0 0;font-family:'+titleFont(draft)+';font-size:'+titleSize(draft)+'px;font-weight:600;font-style:normal;line-height:1.25;letter-spacing:-.8px;color:'+p.ink+';overflow-wrap:anywhere;">'+lines(draft.title||'제목 없는 이야기')+'</div>'
      +(has(draft.subtitle)?'<div'+field(o,'subtitle')+' style="margin:6px 0 0;font-family:'+LATIN_SERIF+';font-size:15px;font-style:italic;line-height:1.7;color:'+p.muted+';overflow-wrap:anywhere;">'+lines(draft.subtitle)+'</div>':'')
      +(tags.length?'<div'+field(o,'tags')+' style="margin:8px 0 0;font-family:'+LATIN_SERIF+';font-size:12px;font-style:italic;line-height:1.7;color:'+p.muted+';overflow-wrap:anywhere;">'+tags.map(tag=>'#'+esc(tag)).join(' &nbsp;')+'</div>':'')
      +table([rule('38%',2,p.accent),cell('&#9679;','width:1%;padding:0 2px;vertical-align:middle;font-family:Arial,sans-serif;font-size:10px;line-height:1;color:'+p.accent+';'),rule('61%',1,p.line)],'margin:18px 0 0;')
      +table([cell('<span'+field(o,'chapter')+'>'+(has(draft.chapter)?lines(draft.chapter):'&nbsp;')+'</span>','text-align:left;padding:6px 10px 0 0;font-family:'+LATIN_SERIF+';font-size:12px;font-style:italic;line-height:1.6;color:'+p.muted+';overflow-wrap:anywhere;'),cell('&#9834;','width:1%;white-space:nowrap;text-align:right;padding:6px 0 0;font-family:'+LATIN_SERIF+';font-size:13px;line-height:1.6;color:'+p.accent+';')]);
    const album='<div style="margin:26px 0 0;padding:'+(pad-8)+'px '+pad+'px;border:0;border-radius:'+(soft?18:0)+'px;background-color:'+p.bg+';color:'+p.ink+';">'+besides(art,track,artWidth,true,inner,'0')+'</div>';
    const list=hasModels(draft)?'<div style="margin:16px 0 10px;">'+fleuron(t,'&#9834;','0 0 8px')+modelRows(draft).map(([label,value,key],index)=>table([
      cell(String(index+1).padStart(2,'0'),'width:30px;padding:5px 0;vertical-align:baseline;font-family:'+LATIN_SERIF+';font-size:12px;font-style:italic;line-height:1.7;color:'+t.accent+';'),
      cell(label,'width:30%;padding:5px 10px 5px 0;vertical-align:baseline;font-family:'+LATIN_SERIF+';font-size:13px;font-style:italic;line-height:1.7;color:'+t.muted+';'),
      cell('<span'+field(o,key)+'>'+lines(String(value||'').trim()||'—')+'</span>','padding:5px 0;text-align:right;vertical-align:baseline;font-family:'+LATIN_SERIF+';font-size:13px;line-height:1.7;color:'+t.ink+';overflow-wrap:anywhere;')
    ])).join('')+'</div>':'';
    return {frame:PLAIN,top:header+VIDEO_SLOT+album+list,footer:finis(draft,t,o,'THE RECITAL ENDS'),
      chapter:'font-family:'+titleFont(draft)+';font-size:21px;font-weight:400;font-style:italic;line-height:1.5;text-align:center;color:'+t.ink+';margin:0;overflow-wrap:anywhere;'};
  }

  /* ───────── C · 다이어리 → 개인 일지 ───────── */
  function diary(draft,t,image,o){
    const ms=L().mastheadSettings(draft),font=bodyFamily(draft);
    const when=[['date',lines(draft.date)],['location',lines(draft.location)]].filter(([,v])=>v).map(([key,value])=>'<span'+field(o,key)+'>'+value+'</span>');
    const header='<div style="text-align:center;"><div style="'+caps(10,t.muted,'letter-spacing:4px;')+'">PRIVATE JOURNAL'+(has(draft.issue)?' &nbsp;·&nbsp; No. <span'+field(o,'issue')+'>'+lines(draft.issue)+'</span>':'')+'</div><div'+field(o,'paperName')+' style="margin:8px 0 0;font-family:'+LATIN_SERIF+';font-size:'+ms.mastheadSize+'px;font-weight:600;font-style:italic;letter-spacing:-1px;line-height:'+ms.mastheadLineHeight+';color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.paperName||'FOG & INK')+'</div>'+(when.length?'<div style="margin:6px 0 0;font-family:'+LATIN_SERIF+';font-size:13px;font-style:italic;line-height:1.8;color:'+t.muted+';overflow-wrap:anywhere;">'+when.join(', ')+'</div>':'')+'</div>'+fleuron(t,'&#10087;','14px 0 0');
    const gap=num(draft.diaryPhotoGap,0,160,48),side=num(draft.diaryPhotoSideGap,0,80,12),border='0';
    const photo=image?'<div style="width:100%;box-sizing:border-box;margin:26px 0 0;padding:'+side+'px '+side+'px '+gap+'px;border:'+border+';background-color:'+L().diaryPhotoFrameColor(t,draft)+';">'+cover(image,draft)+'</div>':'';
    const tags=tagsOf(draft);
    const entry='<div style="margin:28px 0 0;">'+(has(draft.storyLabel)?'<div'+field(o,'storyLabel')+' style="margin:0 0 8px;font-family:'+LATIN_SERIF+';font-size:13px;font-style:italic;line-height:1.7;color:'+t.accent+';overflow-wrap:anywhere;">'+lines(draft.storyLabel)+'</div>':'')+'<div'+field(o,'title')+' style="font-family:'+(draft.bodyFont==='serif'?LATIN_SERIF:font)+';font-size:'+titleSize(draft)+'px;font-weight:600;font-style:normal;line-height:1.35;letter-spacing:-.8px;margin:0;color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.title||'제목 없는 이야기')+'</div>'+(has(draft.subtitle)?'<div'+field(o,'subtitle')+' style="margin:10px 0 0;font-family:'+font+';font-size:14px;font-style:italic;line-height:1.9;color:'+t.muted+';overflow-wrap:anywhere;">'+lines(draft.subtitle)+'</div>':'')+(tags.length?'<div'+field(o,'tags')+' style="margin:8px 0 0;font-family:'+LATIN_SERIF+';font-size:11px;font-style:italic;line-height:1.8;color:'+t.muted+';overflow-wrap:anywhere;">'+tags.map(tag=>esc(tag)).join(', ')+'</div>':'')+'</div>';
    const notes=hasModels(draft)?'<div style="margin:22px 0 8px;padding:10px 0;border:0;border-top:1px solid '+t.line+';border-bottom:1px solid '+t.line+';">'+modelRows(draft).map(([label,value,key])=>'<div style="margin:0;padding:2px 0;font-size:13px;line-height:1.7;overflow-wrap:anywhere;"><span style="display:inline-block;min-width:92px;vertical-align:top;font-family:'+LATIN_SERIF+';font-style:italic;color:'+t.muted+';">'+label+'</span><span'+field(o,key)+' style="font-family:'+font+';color:'+t.ink+';">'+lines(String(value||'').trim()||'—')+'</span></div>').join('')+'</div>':'';
    const name=String(draft.authorName||'').replace(/\s+/g,' ').trim().slice(0,60);
    const footer='<div style="margin:'+footGap(draft)+'px 0 0;">'+(name||o.preview?'<div style="text-align:right;font-family:'+LATIN_SERIF+';font-size:15px;font-style:italic;line-height:1.8;color:'+t.ink+';">'+(name?'— ':'')+'<span'+field(o,'authorName')+'>'+esc(name)+'</span></div>':'')+fleuron(t,'&#10087;','12px 0 0')+'<div style="margin:8px 0 0;text-align:center;"><a href="'+HOME+'" target="_blank" rel="noopener noreferrer" style="text-decoration:none;"><span style="'+caps(9,t.muted,'letter-spacing:3px;')+'">FOG &amp; INK</span></a></div></div>';
    return {frame:PLAIN,top:header+VIDEO_SLOT+photo+entry+notes,footer,
      chapter:'font-family:'+(draft.bodyFont==='serif'?LATIN_SERIF:font)+';font-size:20px;font-weight:400;font-style:italic;line-height:1.6;color:'+t.ink+';margin:0;overflow-wrap:anywhere;'};
  }

  /* ───────── D · 시네마 → 극장 플레이빌 ───────── */
  function cinema(draft,t,image,o){
    const ms=L().mastheadSettings(draft),align=['left','center','right'].includes(draft.cinemaMastheadAlign)?draft.cinemaMastheadAlign:'center',poster=L().cinemaPosterSize(draft),meta=metaParts(draft,o,'PROGRAMME No. '),tags=tagsOf(draft);
    const header='<div style="text-align:'+align+';'+caps(10,t.muted,'letter-spacing:4px;')+'">THE PRIVATE SCREENING</div><div'+field(o,'paperName')+' style="margin:8px 0 0;font-family:'+LATIN_SERIF+';font-size:'+ms.mastheadSize+'px;font-weight:600;font-style:normal;letter-spacing:1px;line-height:'+ms.mastheadLineHeight+';text-align:'+align+';color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.paperName||'FOG & INK')+'</div>'+double(t,'14px 0 0')+(meta.length?'<div style="padding:7px 0;text-align:center;'+caps(10,t.ink,'letter-spacing:1.5px;overflow-wrap:anywhere;')+'">'+meta.join(' &nbsp;·&nbsp; ')+'</div>'+hair(t,'0'):'');
    const art=cover(image,draft);
    const credits=hasModels(draft)?'<div style="margin:18px 0 0;padding:10px 0 0;border:0;border-top:1px solid '+t.line+';">'+modelRows(draft).map(([label,value,key])=>'<div style="margin:0;padding:1px 0;font-family:'+LATIN_SERIF+';font-size:12px;line-height:1.75;color:'+t.ink+';overflow-wrap:anywhere;"><span style="font-style:italic;color:'+t.muted+';">'+label+' :</span> <span'+field(o,key)+'>'+lines(String(value||'').trim()||'—')+'</span></div>').join('')+'</div>':'';
    const track='<div style="'+caps(9,t.accent,'letter-spacing:3px;')+'">'+(has(draft.storyLabel)?'<span'+field(o,'storyLabel')+'>'+lines(draft.storyLabel)+'</span>':'NOW SHOWING')+'</div>'
      +'<div'+field(o,'title')+' style="margin:10px 0 0;font-family:'+titleFont(draft)+';font-size:'+titleSize(draft)+'px;font-weight:600;font-style:normal;line-height:1.2;letter-spacing:-1px;color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.title||'제목 없는 이야기')+'</div>'
      +(has(draft.subtitle)?'<div'+field(o,'subtitle')+' style="margin:8px 0 0;font-family:'+LATIN_SERIF+';font-size:15px;font-style:italic;line-height:1.7;color:'+t.muted+';overflow-wrap:anywhere;">'+lines(draft.subtitle)+'</div>':'')
      +(tags.length?'<div'+field(o,'tags')+' style="margin:12px 0 0;'+caps(9,t.ink,'letter-spacing:1.5px;overflow-wrap:anywhere;')+'">'+tags.map(tag=>esc(tag)).join(' &nbsp;<span style="color:'+t.accent+';">&#10022;</span>&nbsp; ')+'</div>':'')
      +(has(draft.filmSynopsis)?'<div'+field(o,'filmSynopsis')+' style="margin:14px 0 0;font-family:'+bodyFamily(draft)+';font-size:14px;line-height:1.9;color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.filmSynopsis)+'</div>':'')
      +credits;
    const hero=besides(art,track,poster.width,draft.cinemaPosterSide==='left',contentWidth(draft),'28px 0 22px');
    return {frame:PLAIN,top:header+VIDEO_SLOT+hero,footer:finis(draft,t,o,'FINIS'),
      chapter:'font-family:'+titleFont(draft)+';font-size:21px;font-weight:600;font-style:normal;line-height:1.6;letter-spacing:.5px;text-align:center;color:'+t.ink+';margin:0;overflow-wrap:anywhere;'};
  }

  /* ───────── E · 여정 → 여행 일지 ───────── */
  function journey(draft,t,image,o){
    const size=num(draft.journeyMastheadSize,12,100,18),lh=L().mastheadSettings(draft).mastheadLineHeight;
    const header=table([
      cell('<div'+field(o,'paperName')+' style="font-family:'+LATIN_SERIF+';font-size:'+size+'px;font-weight:600;line-height:'+lh+';letter-spacing:.5px;color:'+t.ink+';overflow-wrap:anywhere;">'+(has(draft.paperName)?lines(draft.paperName):'&nbsp;')+'</div>','vertical-align:bottom;text-align:left;padding:0 12px 6px 0;'),
      cell('A&nbsp;TRAVELLER&#39;S&nbsp;JOURNAL','width:200px;white-space:nowrap;word-break:keep-all;overflow-wrap:normal;vertical-align:bottom;text-align:right;padding:0 0 8px;'+caps(9,t.muted,'letter-spacing:3px;'))
    ])+hair(t,'0');
    const ledgerCell=(label,key,value,index)=>cell('<div style="'+caps(9,t.muted)+'">'+label+'</div><div'+field(o,key)+' style="margin:1px 0 0;font-family:'+LATIN_SERIF+';font-size:13px;line-height:1.7;color:'+t.ink+';overflow-wrap:anywhere;">'+(value||'—')+'</div>','width:33.333%;padding:8px 10px;text-align:center;'+(index?'border-left:1px solid '+t.line+';':''));
    const ledger=hasFolio(draft)?table([ledgerCell('DATE','date',lines(draft.date),0),ledgerCell('PLACE','location',lines(draft.location),1),ledgerCell('ENTRY No.','issue',lines(draft.issue),2)],'margin:22px 0 0;border-top:3px double '+t.line+';border-bottom:1px solid '+t.line+';'):'';
    const tags=tagsOf(draft);
    const notes=(has(draft.filmSynopsis)?'<div'+field(o,'filmSynopsis')+' style="max-width:540px;margin:20px auto 0;font-family:'+bodyFamily(draft)+';font-size:14px;line-height:2;text-align:center;color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.filmSynopsis)+'</div>':'');
    const draftNoTags={...draft,tags:''};
    const title=headline(draftNoTags,t,o,'center','26px 0 0')+fleuron(t,'&#10086;','14px 0 0');
    const tagLine=tags.length?'<div'+field(o,'tags')+' style="margin:12px 0 0;text-align:center;'+caps(10,t.muted,'letter-spacing:1px;overflow-wrap:anywhere;')+'">'+tags.map(tag=>esc(tag)).join(' &nbsp;·&nbsp; ')+'</div>':'';
    return {frame:PLAIN,top:header+title+ledger+VIDEO_SLOT+framed(image,draft,t,'22px 0 0')+notes+tagLine+columns(draft,t,o),footer:finis(draft,t,o,'HERE ENDS THE JOURNAL'),
      chapter:'font-family:'+titleFont(draft)+';font-size:20px;font-weight:600;font-style:normal;line-height:1.7;color:'+t.ink+';margin:0;overflow-wrap:anywhere;'};
  }

  /* ───────── F · 표본 도록 (group B only) ───────── */
  function plate(draft,t,image,o){
    const ms=L().mastheadSettings(draft),issue=String(draft.issue||'').trim();
    const mark=/^\d{1,4}$/.test(issue)&&Number(issue)>0?roman(Number(issue)):issue?lines(issue):'I';
    const where=[['location',lines(draft.location)],['date',lines(draft.date)]].filter(([,v])=>v).map(([key,value])=>'<span'+field(o,key)+'>'+value+'</span>');
    const header='<div style="text-align:center;'+caps(10,t.muted,'letter-spacing:4px;')+'">A DESCRIPTIVE CATALOGUE OF</div>'
      +'<div'+field(o,'paperName')+' style="margin:6px 0 0;font-family:'+LATIN_SERIF+';font-size:'+ms.mastheadSize+'px;font-weight:600;font-style:italic;letter-spacing:-1px;line-height:'+ms.mastheadLineHeight+';text-align:center;color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.paperName||'FOG & INK')+'</div>'
      +(where.length?'<div style="margin:4px 0 0;text-align:center;font-family:'+LATIN_SERIF+';font-size:13px;font-style:italic;line-height:1.8;letter-spacing:.6px;word-spacing:2px;color:'+t.muted+';overflow-wrap:anywhere;">Specimens Collected at '+where.join(', ')+'</div>':'')
      +fleuron(t,'&#10087;','14px 0 0');
    const plateLine='<div style="margin:22px 0 0;text-align:center;'+caps(11,t.ink,'letter-spacing:5px;overflow-wrap:anywhere;')+'">PLATE <span'+field(o,'issue')+'>'+mark+'</span>.</div>'
      +(has(draft.storyLabel)?'<div'+field(o,'storyLabel')+' style="margin:2px 0 0;text-align:center;'+caps(9,t.muted,'letter-spacing:2px;overflow-wrap:anywhere;')+'">'+lines(draft.storyLabel)+'</div>':'');
    const caption='<div style="margin:'+(image?'16px':'14px')+' 0 0;text-align:center;font-family:'+LATIN_SERIF+';font-size:14px;font-style:italic;line-height:1.8;letter-spacing:.5px;word-spacing:2px;color:'+t.muted+';overflow-wrap:anywhere;">'+(image?'Fig. 1&nbsp; —&nbsp; ':'')
      +'<span'+field(o,'title')+' style="color:'+t.ink+';">'+lines(draft.title||'제목 없는 이야기')+'</span>'
      +(has(draft.subtitle)||o.preview?'<span>,&nbsp; </span><span'+field(o,'subtitle')+'>'+lines(draft.subtitle)+'</span>':'')+(/[.!?…。]\s*$/.test(String(draft.subtitle||draft.title||''))?'':'.')+'</div>';
    const tags=tagsOf(draft),row=(label,content)=>'<div style="margin:0;font-family:'+LATIN_SERIF+';font-size:13px;line-height:1.9;color:'+t.ink+';overflow-wrap:anywhere;"><span style="font-style:italic;color:'+t.muted+';">'+label+' —</span> '+content+'</div>';
    const name=String(draft.authorName||'').replace(/\s+/g,' ').trim().slice(0,60);
    const modelPairs=[['mainModel',draft.mainModel],['secondaryModel',draft.secondaryModel]],models=modelPairs.filter(([,v])=>has(v)).map(([key,value])=>'<span'+field(o,key)+'>'+lines(String(value).trim())+'</span>');
    if(o.preview)for(const [key,value] of modelPairs)if(!has(value))models.push('<span'+field(o,key)+'></span>');
    const rows=[
      name||o.preview?row('Collected by','<span'+field(o,'authorName')+'>'+esc(name)+'</span>'):'',
      models.length?row('Recorded with',models.join('').replace(/<\/span><span/g,'</span> · <span').replace(/ · (<span[^>]*><\/span>)/g,' $1')):'',
      has(draft.prompt)||o.preview?row('Preparation','<span'+field(o,'prompt')+'>'+lines(String(draft.prompt||'').trim())+'</span>'):'',
      tags.length||o.preview?row('Classification','<span'+field(o,'tags')+'>'+tags.map(tag=>esc(tag)).join(' · ')+'</span>'):''
    ].join('');
    const card=table([
      cell('<div style="'+caps(8,t.muted)+'">No.</div><div style="font-family:'+LATIN_SERIF+';font-size:20px;line-height:1.4;color:'+t.accent+';overflow-wrap:anywhere;">'+mark+'</div>','width:70px;padding:12px;border-right:1px solid '+t.line+';text-align:center;vertical-align:middle;'),
      cell(rows||row('Classification','—'),'padding:10px 16px;vertical-align:middle;')
    ],'margin:16px 0 10px;border:1px solid '+t.line+';');
    return {frame:PLAIN,top:header+plateLine+VIDEO_SLOT+framed(image,draft,t,'18px 0 0')+caption+card,footer:finis(draft,t,o,'END OF THE CATALOGUE'),
      chapter:'font-family:'+titleFont(draft)+';font-size:20px;font-weight:400;font-style:italic;line-height:1.6;text-align:center;color:'+t.ink+';margin:0;overflow-wrap:anywhere;'};
  }

  const hasCast=draft=>(Array.isArray(draft.characters)?draft.characters:[]).some(c=>c&&(has(c.name)||has(c.description)||has(c.image)));


  /* ───────── G · 연극 프로그램 (group B only) ───────── */
  function theatre(draft,t,image,o){
    const ms=L().mastheadSettings(draft),tags=tagsOf(draft);
    const when=[['date',lines(draft.date)],['location',lines(draft.location)]].filter(([,v])=>v).map(([key,value])=>'<span'+field(o,key)+'>'+value+'</span>');
    const header='<div style="text-align:center;'+caps(10,t.muted,'letter-spacing:4px;')+'">THEATRE OF</div>'
      +'<div'+field(o,'paperName')+' style="margin:4px 0 0;font-family:'+LATIN_SERIF+';font-size:'+ms.mastheadSize+'px;font-weight:600;font-style:normal;letter-spacing:1px;line-height:'+ms.mastheadLineHeight+';text-align:center;color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.paperName||'FOG & INK')+'</div>'
      +'<div style="margin:4px 0 0;text-align:center;font-family:'+LATIN_SERIF+';font-size:13px;font-style:italic;line-height:1.8;letter-spacing:.4px;color:'+t.muted+';overflow-wrap:anywhere;">'+(when.length?'Tonight, '+when.join(' · '):'Tonight')+(has(draft.issue)?' · Programme No. <span'+field(o,'issue')+'>'+lines(draft.issue)+'</span>':'')+'</div>'
      +double(t,'14px 0 0');
    const bill='<div style="margin:24px 0 0;text-align:center;">'
      +'<div style="'+caps(10,t.accent,'letter-spacing:4px;overflow-wrap:anywhere;')+'">'+(has(draft.storyLabel)?'<span'+field(o,'storyLabel')+'>'+lines(draft.storyLabel)+'</span>':'FOR ONE NIGHT ONLY')+'</div>'
      +'<div'+field(o,'title')+' style="margin:6px 0 0;font-family:'+titleFont(draft)+';font-size:'+titleSize(draft)+'px;font-weight:600;font-style:normal;line-height:1.3;letter-spacing:-1px;color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.title||'제목 없는 이야기')+'</div>'
      +(has(draft.subtitle)?'<div'+field(o,'subtitle')+' style="margin:8px 0 0;font-family:'+LATIN_SERIF+';font-size:15px;font-style:italic;line-height:1.8;color:'+t.muted+';overflow-wrap:anywhere;">'+lines(draft.subtitle)+'</div>':'')
      +(tags.length?'<div'+field(o,'tags')+' style="margin:10px 0 0;'+caps(9,t.muted,'letter-spacing:1.5px;overflow-wrap:anywhere;')+'">'+tags.map(tag=>esc(tag)).join(' &nbsp;<span style="color:'+t.accent+';">&#10022;</span>&nbsp; ')+'</div>':'')
      +'</div>'+fleuron(t,'&#10022;','14px 0 0');
    const credit=(label,key,value)=>'<div style="margin:0;font-family:'+LATIN_SERIF+';font-size:13px;font-style:italic;line-height:1.9;letter-spacing:.3px;color:'+t.muted+';overflow-wrap:anywhere;">'+label+' &nbsp;<span'+field(o,key)+' style="font-style:normal;color:'+t.ink+';">'+lines(String(value||'').trim())+'</span></div>';
    const creditRows=[['Script by','mainModel',draft.mainModel],['Understudy','secondaryModel',draft.secondaryModel],['Staged with','prompt',draft.prompt]].filter(([,,v])=>has(v)||o.preview).map(([label,key,value])=>credit(label,key,value)).join('');
    const script=creditRows?'<div style="margin:16px 0 0;text-align:center;">'+creditRows+'</div>':'';
    const cast=hasCast(draft)?'<div style="margin:28px 0 0;text-align:center;'+caps(11,t.ink,'letter-spacing:4px;')+'">DRAMATIS PERSONÆ</div>'+hair(t,'8px 0 0'):'';
    return {frame:PLAIN,top:header+bill+VIDEO_SLOT+framed(image,draft,t,'20px 0 0')+script+cast,footer:finis(draft,t,o,'THE CURTAIN FALLS'),
      chapter:'font-family:'+titleFont(draft)+';font-size:22px;font-weight:600;font-style:normal;line-height:1.5;text-align:center;color:'+t.ink+';margin:0;overflow-wrap:anywhere;'};
  }

  /* ───────── H · 사건 기록부 (group B only) ───────── */
  function casefile(draft,t,image,o){
    const ms=L().mastheadSettings(draft),tags=tagsOf(draft),name=String(draft.authorName||'').replace(/\s+/g,' ').trim().slice(0,60);
    const stamp='<span style="display:inline-block;padding:6px 12px;border:2px solid '+t.accent+';'+caps(12,t.accent,'letter-spacing:3px;font-weight:700;line-height:1.5;white-space:nowrap;')+'">CASE No. <span'+field(o,'issue')+'>'+(has(draft.issue)?lines(draft.issue):'—')+'</span></span>';
    const stampRoom=Math.min(280,Math.round(30+10*('CASE No. '+(has(draft.issue)?String(draft.issue).trim():'—')).length)),head='<div style="'+caps(10,t.muted,'letter-spacing:4px;')+'">CONFIDENTIAL</div><div'+field(o,'paperName')+' style="margin:2px 0 0;font-family:'+LATIN_SERIF+';font-size:'+ms.mastheadSize+'px;font-weight:700;font-style:normal;letter-spacing:1px;line-height:'+ms.mastheadLineHeight+';color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.paperName||'FOG & INK')+'</div><div style="margin:2px 0 0;'+caps(10,t.muted,'letter-spacing:3px;')+'">CASE FILES &amp; DEPOSITIONS</div>';
    const header='<div style="margin:0;text-align:left;">'
      +'<div style="display:inline-block;vertical-align:middle;width:100%;max-width:'+Math.max(200,contentWidth(draft)-stampRoom-8)+'px;box-sizing:border-box;margin:0;padding:0 12px 0 0;">'+head+'</div>'
      +'<div style="display:inline-block;vertical-align:middle;width:'+stampRoom+'px;box-sizing:border-box;margin:0;padding:8px 0;text-align:left;">'+stamp+'</div>'
      +'</div>'+double(t,'14px 0 0');
    const box=(label,key,value,width)=>cell('<div style="'+caps(8,t.muted,'letter-spacing:1.5px;')+'">'+label+'</div><div'+(key?field(o,key):'')+' style="font-family:'+LATIN_SERIF+';font-size:14px;line-height:1.7;color:'+t.ink+';overflow-wrap:anywhere;">'+(value||'—')+'</div>','width:'+width+';padding:8px 10px;border:1px solid '+t.line+';');
    const facts=table([box('DATE OF INCIDENT','date',lines(draft.date),'34%'),box('PLACE','location',lines(draft.location),'33%'),box('FILED BY','authorName',esc(name),'33%')],'margin:16px 0 0;');
    const matter='<div style="margin:24px 0 0;">'
      +'<div style="'+caps(10,t.accent,'letter-spacing:3px;overflow-wrap:anywhere;')+'">'+(has(draft.storyLabel)?'<span'+field(o,'storyLabel')+'>'+lines(draft.storyLabel)+'</span>':'IN THE MATTER OF')+'</div>'
      +'<div'+field(o,'title')+' style="margin:4px 0 0;font-family:'+titleFont(draft)+';font-size:'+titleSize(draft)+'px;font-weight:600;font-style:normal;line-height:1.3;letter-spacing:-1px;color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.title||'제목 없는 이야기')+'</div>'
      +(has(draft.subtitle)?'<div'+field(o,'subtitle')+' style="margin:6px 0 0;font-family:'+LATIN_SERIF+';font-size:15px;font-style:italic;line-height:1.8;color:'+t.muted+';overflow-wrap:anywhere;">'+lines(draft.subtitle)+'</div>':'')
      +(tags.length?'<div style="margin:8px 0 0;'+caps(9,t.muted,'letter-spacing:1.5px;overflow-wrap:anywhere;')+'">FILED UNDER &nbsp;—&nbsp; <span'+field(o,'tags')+' style="color:'+t.ink+';">'+tags.map(tag=>esc(tag)).join(' · ')+'</span></div>':'')
      +'</div>';
    const exhibit=image?framed(image,draft,t,'20px 0 0')+'<div style="margin:8px 0 0;'+caps(9,t.muted,'letter-spacing:1.5px;')+'">EXHIBIT A &nbsp;—&nbsp; <span style="font-style:italic;letter-spacing:.3px;">photograph recovered at the scene</span></div>':'';
    const tools=hasModels(draft)?table(modelRows(draft).map(([label,value,key],index)=>box(label.toUpperCase(),key,lines(String(value||'').trim()),index?'33%':'34%')),'margin:20px 0 0;'):'';
    const persons=hasCast(draft)?'<div style="margin:26px 0 0;'+caps(10,t.ink,'letter-spacing:3px;')+'">PERSONS OF INTEREST</div>'+hair(t,'6px 0 0'):'';
    return {frame:PLAIN,top:header+facts+matter+VIDEO_SLOT+exhibit+tools+persons,footer:finis(draft,t,o,'CASE REMAINS OPEN'),
      chapter:'font-family:'+titleFont(draft)+';font-size:20px;font-weight:600;font-style:normal;line-height:1.6;text-align:left;color:'+t.ink+';margin:0;overflow-wrap:anywhere;'};
  }

  /* ───────── I · 봉투 서신 (group B only) ───────── */
  function envelope(draft,t,image,o){
    const ms=L().mastheadSettings(draft),tags=tagsOf(draft),name=String(draft.authorName||'').replace(/\s+/g,' ').trim().slice(0,60);
    const stripe=margin=>'<div aria-hidden="true" style="margin:'+margin+';height:0;padding:0;border:0;border-top:2px dashed '+t.accent+';font-size:0;line-height:0;">&nbsp;</div>';
    const stamp='<span style="display:inline-block;width:66px;height:80px;box-sizing:border-box;padding:3px;border:1px dashed '+t.line+';vertical-align:top;"><span style="display:block;height:72px;box-sizing:border-box;border:1px solid '+t.line+';text-align:center;"><span style="display:block;margin:10px 0 0;'+caps(8,t.accent,'letter-spacing:1px;line-height:1.4;')+'">ONE<br>PENNY</span><span style="display:block;margin:2px 0 0;font-family:'+LATIN_SERIF+';font-size:17px;line-height:1.2;color:'+t.accent+';">&#10086;</span></span></span>';
    const postmark='<span style="display:inline-block;width:72px;height:72px;box-sizing:border-box;margin:14px 0 0 -16px;border:1px solid '+t.muted+';border-radius:50%;text-align:center;vertical-align:top;"><span style="display:block;margin:15px 5px 0;'+caps(7,t.muted,'letter-spacing:1px;line-height:1.5;overflow-wrap:anywhere;')+'">'+(has(draft.location)?esc(String(draft.location).toUpperCase().slice(0,14)):'FOG &amp; INK')+'<br>'+esc(String(draft.date||'').slice(0,14))+'</span></span>';
    const bars='<span aria-hidden="true" style="display:inline-block;width:40px;margin:30px 0 0 2px;vertical-align:top;">'+[0,1,2,3].map(()=>'<span style="display:block;height:0;margin:0 0 5px;padding:0;border:0;border-top:1px solid '+t.muted+';font-size:0;line-height:0;">&nbsp;</span>').join('')+'</span>';
    const postWidth=166,head='<div style="'+caps(9,t.muted,'letter-spacing:3px;')+'">CORRESPONDENCE'+(has(draft.issue)||o.preview?' &nbsp;·&nbsp; No. <span'+field(o,'issue')+'>'+lines(draft.issue)+'</span>':'')+'</div>'
      +'<div'+field(o,'paperName')+' style="margin:4px 0 0;font-family:'+LATIN_SERIF+';font-size:'+ms.mastheadSize+'px;font-weight:600;font-style:italic;letter-spacing:-.5px;line-height:'+ms.mastheadLineHeight+';color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.paperName||'FOG & INK')+'</div>'
      +'<div style="margin:8px 0 0;"><span style="display:inline-block;padding:3px 8px;border:1px solid '+t.accent+';'+caps(8,t.accent,'letter-spacing:2px;line-height:1.5;')+'">PAR AVION &nbsp;·&nbsp; BY AIR MAIL</span></div>';
    const header='<div style="margin:0;text-align:left;font-size:0;">'
      +'<div style="display:inline-block;vertical-align:top;width:100%;max-width:'+Math.max(200,contentWidth(draft)-postWidth-8)+'px;box-sizing:border-box;margin:0;padding:0 12px 10px 0;font-size:14px;">'+head+'</div>'
      +'<div style="display:inline-block;vertical-align:top;width:'+postWidth+'px;margin:0;white-space:nowrap;font-size:14px;">'+stamp+postmark+bars+'</div></div>';
    const addressLine=(key,value,size,color)=>'<div'+(key?field(o,key):'')+' style="margin:0;padding:5px 0 4px;border:0;border-bottom:1px solid '+t.line+';font-family:'+LATIN_SERIF+';font-size:'+size+'px;font-style:italic;line-height:1.6;color:'+color+';overflow-wrap:anywhere;">'+(value||'&nbsp;')+'</div>';
    const addressee='<div style="width:100%;max-width:340px;margin:22px 0 0 auto;">'
      +'<div style="'+caps(9,t.muted,'letter-spacing:3px;')+'">TO</div>'
      +addressLine('storyLabel',has(draft.storyLabel)?lines(draft.storyLabel):'A Reader',20,t.ink)
      +addressLine('location',lines(draft.location),13,t.muted)
      +addressLine('date',lines(draft.date),13,t.muted)+'</div>';
    const heading='<div'+field(o,'title')+' style="margin:28px 0 0;font-family:'+titleFont(draft)+';font-size:'+titleSize(draft)+'px;font-weight:600;font-style:italic;line-height:1.3;letter-spacing:-.5px;color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.title||'제목 없는 이야기')+'</div>'
      +(has(draft.subtitle)?'<div'+field(o,'subtitle')+' style="margin:6px 0 0;font-family:'+LATIN_SERIF+';font-size:15px;font-style:italic;line-height:1.8;color:'+t.muted+';overflow-wrap:anywhere;">'+lines(draft.subtitle)+'</div>':'')
      +(tags.length?'<div'+field(o,'tags')+' style="margin:6px 0 0;font-family:'+LATIN_SERIF+';font-size:12px;font-style:italic;line-height:1.8;color:'+t.muted+';overflow-wrap:anywhere;">'+tags.map(tag=>'#'+esc(tag)).join(' &nbsp;')+'</div>':'');
    const enclosed=image?framed(image,draft,t,'22px 0 0')+'<div style="margin:8px 0 0;text-align:center;font-family:'+LATIN_SERIF+';font-size:12px;font-style:italic;letter-spacing:.3px;line-height:1.8;color:'+t.muted+';">— enclosed with this letter —</div>':'';
    const models=modelRows(draft).filter(([,value])=>has(value)||o.preview).map(([,value,key])=>'<span'+field(o,key)+'>'+lines(String(value||'').trim())+'</span>');
    const sign='<div style="margin:26px 0 0;text-align:right;">'
      +'<div style="font-family:'+LATIN_SERIF+';font-size:14px;font-style:italic;line-height:1.7;color:'+t.muted+';">Yours faithfully,</div>'
      +(name||o.preview?'<div'+field(o,'authorName')+' style="margin:0;font-family:'+LATIN_SERIF+';font-size:18px;font-style:italic;line-height:1.6;color:'+t.ink+';overflow-wrap:anywhere;">'+esc(name)+'</div>':'')
      +(models.length?'<div style="margin:4px 0 0;font-family:'+LATIN_SERIF+';font-size:12px;font-style:italic;line-height:1.7;color:'+t.muted+';overflow-wrap:anywhere;">written with '+models.join(' · ').replace(/ · (<span[^>]*><\/span>)/g,' $1')+'</div>':'')+'</div>';
    const home='<a href="'+HOME+'" target="_blank" rel="noopener noreferrer" style="text-decoration:none;"><span style="'+caps(10,t.accent,'letter-spacing:4px;')+'">FOG &amp; INK</span></a>';
    const footer='<div style="margin:'+footGap(draft)+'px 0 0;text-align:center;">'+stripe('0 0 14px')+'<div style="'+caps(10,t.muted,'letter-spacing:4px;')+'">SEALED &amp; SENT BY '+home+'</div></div>';
    return {frame:PLAIN,top:stripe('0 0 18px')+header+addressee+stripe('24px 0 0')+heading+VIDEO_SLOT+enclosed,sign,footer,
      chapter:'font-family:'+titleFont(draft)+';font-size:21px;font-weight:600;font-style:italic;line-height:1.6;text-align:center;color:'+t.ink+';margin:0;overflow-wrap:anywhere;'};
  }

  /* ───────── J · 천문 관측일지 (group B only) ───────── */
  function starchart(draft,t,image,o){
    const tags=tagsOf(draft),name=String(draft.authorName||'').replace(/\s+/g,' ').trim().slice(0,60);
    const dot=(size,color,top,side)=>'<span style="display:inline-block;width:'+size+'px;height:'+size+'px;margin:'+top+'px '+side+'px 0;vertical-align:top;border-radius:50%;background-color:'+color+';font-size:0;line-height:0;">&nbsp;</span>';
    const stars=lit=>'<div aria-hidden="true" style="height:20px;margin:0;text-align:center;font-size:0;line-height:0;white-space:nowrap;">'+[[3,2,13],[2,12,10],[4,6,17],[2,15,8],[3,1,20],[2,10,11],[4,4,15],[2,14,9],[3,8,16]].map(([size,top,side],i)=>dot(size,i===lit?t.accent:t.muted,top,side)).join('')+'</div>';
    /* The words inside the dial stay fixed so a long paper name never spills out of the circle. */
    const dial='<div'+(o.preview?' data-b-anchor':'')+' style="margin:18px 0;text-align:center;"><div style="display:inline-block;width:250px;height:250px;box-sizing:border-box;padding:7px;border:1px solid '+t.line+';border-radius:50%;vertical-align:top;">'
      +'<div style="height:234px;box-sizing:border-box;padding:0;border:1px solid '+t.accent+';border-radius:50%;text-align:center;">'
      +'<table style="width:100%;height:232px;border-collapse:collapse;border:0;margin:0;"><tbody><tr style="border:0;"><td style="border:0;padding:8px 16px 0;text-align:center;vertical-align:middle;">'
      +'<div style="'+caps(9,t.muted,'letter-spacing:3px;white-space:nowrap;')+'">CHART No. <span'+field(o,'issue')+'>'+(has(draft.issue)?esc(String(draft.issue).trim().slice(0,8)):'I')+'</span></div>'
      +'<div style="margin:2px 0 0;font-family:'+LATIN_SERIF+';font-size:32px;font-weight:400;font-style:italic;letter-spacing:0;line-height:1.15;color:'+t.ink+';white-space:nowrap;">FOG &amp; INK</div>'
      +'<div'+field(o,'date')+' style="margin:6px 0 0;font-family:'+LATIN_SERIF+';font-size:12px;font-style:italic;line-height:1.6;color:'+t.muted+';overflow-wrap:anywhere;">'+esc(String(draft.date||'').replace(/\s+/g,' ').trim().slice(0,24))+'</div>'
      +'</td></tr></tbody></table></div></div></div>';
    const from=has(draft.location)||o.preview?'A Chart of the Heavens, as observed from <span'+field(o,'location')+'>'+lines(draft.location)+'</span>':'A Chart of the Heavens';
    const header=stars(0)+dial+stars(4)+motto(t,from,'16px 0 0')+double(t,'16px 0 0');
    const heading='<div style="margin:26px 0 0;text-align:center;">'
      +'<div style="'+caps(9,t.accent,'letter-spacing:3px;overflow-wrap:anywhere;')+'">'+(has(draft.storyLabel)?'<span'+field(o,'storyLabel')+'>'+lines(draft.storyLabel)+'</span>':'CONSTELLATION')+'</div>'
      +'<div'+field(o,'title')+' style="margin:4px 0 0;font-family:'+titleFont(draft)+';font-size:'+titleSize(draft)+'px;font-weight:600;font-style:normal;line-height:1.3;letter-spacing:-1px;color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.title||'제목 없는 이야기')+'</div>'
      +(has(draft.subtitle)?'<div'+field(o,'subtitle')+' style="margin:6px 0 0;font-family:'+LATIN_SERIF+';font-size:15px;font-style:italic;line-height:1.8;color:'+t.muted+';overflow-wrap:anywhere;">'+lines(draft.subtitle)+'</div>':'')
      +(tags.length?'<div'+field(o,'tags')+' style="margin:10px 0 0;font-family:'+LATIN_SERIF+';font-size:12px;letter-spacing:1px;line-height:1.8;color:'+t.muted+';overflow-wrap:anywhere;">'+tags.map(tag=>esc(tag)).join(' <span style="color:'+t.accent+';">&nbsp;&#10022;&nbsp;</span> ')+'</div>':'')
      +'</div>';
    const view=image?'<div style="margin:22px 0 0;">'+framed(image,draft,t,'0')
      +'<div style="margin:10px 0 0;text-align:center;'+caps(9,t.muted,'letter-spacing:3px;overflow-wrap:anywhere;')+'">FIELD OF VIEW'+(has(draft.location)?' &nbsp;·&nbsp; '+esc(String(draft.location).toUpperCase()):'')+'</div></div>':'';
    /* Labels right-aligned and values left-aligned on the page's centre line, so every row shares one axis and baseline. */
    const line=(label,key,value)=>'<tr style="border:0;"><td style="width:50%;border:0;padding:2px 9px 2px 0;text-align:right;vertical-align:baseline;'+caps(8,t.muted,'letter-spacing:1.5px;line-height:1.6;white-space:nowrap;')+'">'+label+'</td><td'+field(o,key)+' style="width:50%;border:0;padding:2px 0 2px 9px;text-align:left;vertical-align:baseline;font-family:'+LATIN_SERIF+';font-size:13px;line-height:1.6;color:'+t.ink+';overflow-wrap:anywhere;">'+value+'</td></tr>';
    const notes=[['CHARTED BY','authorName',esc(name)],['LENS','mainModel',lines(String(draft.mainModel||'').trim())],['SECOND LENS','secondaryModel',lines(String(draft.secondaryModel||'').trim())],['NOTES','prompt',lines(String(draft.prompt||'').trim())]].filter(([,,value])=>value||o.preview).map(([label,key,value])=>line(label,key,value)).join('');
    return {frame:PLAIN,top:header+heading+VIDEO_SLOT+view+(notes?'<table style="width:100%;border-collapse:collapse;border:0;margin:12px 0 0;"><tbody>'+notes+'</tbody></table>':''),footer:finis(draft,t,o,'CLEAR SKIES'),
      chapter:'font-family:'+titleFont(draft)+';font-size:21px;font-weight:600;font-style:normal;line-height:1.5;text-align:center;color:'+t.ink+';margin:0;overflow-wrap:anywhere;'};
  }

  const DESIGNS={news,music,diary,cinema,journey,plate,theatre,casefile,envelope,starchart};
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
    return '<div style="'+frameStyle(draft,t,p.frame)+'">'+p.top+(parts.characters||'')+(parts.story||'')+(parts.additional||'')+(p.sign||'')+(parts.comment||'')+p.footer+'</div>';
  }
  function chapterTitleStyle(draft,t){return (DESIGNS[draft.layoutType]||news)(draft,t,'',{preview:false}).chapter;}
  function chapterLabelHTML(draft,titleHTML,number,t){
    if(draft.layoutType==='theatre')return '<span aria-hidden="true" style="display:inline-block;margin:0 0 2px;vertical-align:middle;'+caps(10,t.accent,'letter-spacing:4px;line-height:1.6;')+'">ACT '+roman(number)+'</span><br>'+titleHTML;
    if(draft.layoutType==='starchart')return '<span aria-hidden="true" style="display:inline-block;margin:0 0 2px;vertical-align:middle;'+caps(10,t.accent,'letter-spacing:4px;line-height:1.6;')+'">&#10022; OBSERVATION '+roman(number)+' &#10022;</span><br>'+titleHTML;
    if(draft.layoutType==='casefile')return '<span aria-hidden="true" style="display:inline-block;margin:0 12px 0 0;vertical-align:baseline;'+caps(10,t.accent,'letter-spacing:3px;')+'">STATEMENT '+roman(number)+'.</span>'+titleHTML;
    if(draft.layoutType!=='journey')return titleHTML;
    return '<span aria-hidden="true" style="display:inline-block;margin:0 12px 0 0;vertical-align:baseline;font-family:'+LATIN_SERIF+';font-size:12px;font-weight:400;font-style:normal;letter-spacing:2px;color:'+t.accent+';">ENTRY '+roman(number)+'.</span>'+titleHTML;
  }
  /* Pages whose header already ends on a rule (the model table or notes) don't
     need the story's own opening rule when no character cards sit in between. */
  const closesWithRule=draft=>['news','journey','diary'].includes(draft.layoutType)&&hasModels(draft);
  /* Space above the story's opening rule when no character cards sit between it and the header. */
  const storyGap=draft=>draft.layoutType==='starchart'?16:30;
  const api={NAMES,pieces,pageHTML,frameStyle,chapterTitleStyle,chapterLabelHTML,closesWithRule,storyGap};
  root.FogLayoutsB=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
