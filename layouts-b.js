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

  const NAMES={news:'석간 신문',music:'음악회 프로그램',diary:'개인 일지',cinema:'극장 플레이빌',journey:'여행 일지'};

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
  const double=(t,margin)=>spacer('display:block;height:0;margin:'+margin+';padding:0;border:0;border-top:3px double '+t.line+';');
  function fleuron(t,glyph='&#10086;',margin='16px 0 0'){
    const rule='display:inline-block;width:56px;height:0;vertical-align:middle;margin:0;padding:0;border:0;border-top:1px solid '+t.line+';font-size:0;line-height:0;';
    return '<div aria-hidden="true" style="margin:'+margin+';text-align:center;font-size:0;line-height:1;"><span style="'+rule+'">&nbsp;</span><span style="display:inline-block;margin:0 12px;vertical-align:middle;font-family:'+LATIN_SERIF+';font-size:13px;line-height:1;color:'+t.accent+';">'+glyph+'</span><span style="'+rule+'">&nbsp;</span></div>';
  }
  function headline(draft,t,o,align='center',margin='26px 0 0'){
    const tags=tagsOf(draft);
    return '<div style="margin:'+margin+';text-align:'+align+';">'+(has(draft.storyLabel)?'<div'+field(o,'storyLabel')+' style="margin:0 0 10px;'+caps(10,t.muted,'overflow-wrap:anywhere;')+'">'+lines(draft.storyLabel)+'</div>':'')+'<div'+field(o,'title')+' style="font-family:'+titleFont(draft)+';font-size:'+titleSize(draft)+'px;font-weight:600;font-style:normal;line-height:1.35;letter-spacing:-1px;margin:0;color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.title||'제목 없는 이야기')+'</div>'+(has(draft.subtitle)?'<div'+field(o,'subtitle')+' style="margin:12px 0 0;font-family:'+LATIN_SERIF+';font-size:15px;font-style:italic;line-height:1.85;color:'+t.muted+';overflow-wrap:anywhere;">'+lines(draft.subtitle)+'</div>':'')+(tags.length?'<div'+field(o,'tags')+' style="margin:12px 0 0;'+caps(10,t.muted,'letter-spacing:1px;overflow-wrap:anywhere;')+'">'+tags.map(tag=>esc(tag)).join(' &nbsp;·&nbsp; ')+'</div>':'')+'</div>';
  }
  const framed=(image,draft,t,margin='24px 0 0')=>image?'<div style="margin:'+margin+';padding:4px;border:3px double '+t.line+';">'+cover(image,draft)+'</div>':'';
  function columns(draft,t,o,margin='26px 0 10px'){
    if(!hasModels(draft))return '';
    return table(modelRows(draft).map(([label,value,key],index)=>cell('<div style="'+caps(9,t.accent)+'">'+label.toUpperCase()+'</div><div'+field(o,key)+' style="margin:2px 0 0;font-family:'+LATIN_SERIF+';font-size:13px;line-height:1.7;color:'+t.ink+';overflow-wrap:anywhere;">'+lines(String(value||'').trim()||'—')+'</div>','width:33.333%;padding:10px 10px;text-align:center;'+(index?'border-left:1px solid '+t.line+';':''))),'margin:'+margin+';border-top:1px solid '+t.line+';border-bottom:1px solid '+t.line+';');
  }
  function finis(draft,t,o,word){
    return '<div style="margin:38px 0 0;text-align:center;">'+double(t,'0 0 14px')+'<div style="'+caps(10,t.muted,'letter-spacing:4px;')+'">'+word+'</div><div style="margin:4px 0 0;font-family:'+LATIN_SERIF+';font-size:10px;letter-spacing:.5px;line-height:1.8;color:'+t.muted+';overflow-wrap:anywhere;">'+credit(draft,t,o,t.muted)+'</div></div>';
  }
  const metaParts=(draft,o,issuePrefix)=>[['issue',has(draft.issue)?issuePrefix+lines(draft.issue):''],['location',lines(draft.location)],['date',lines(draft.date)]].filter(([,v])=>v).map(([key,value])=>'<span'+field(o,key)+'>'+value+'</span>');
  const PLAIN='border:0;border-radius:0;box-shadow:none;';

  /* ───────── A · 뉴스 → 석간 신문 ───────── */
  function news(draft,t,image,o){
    const ms=L().mastheadSettings(draft),ear=(content)=>'<span style="display:inline-block;padding:4px 8px;border:1px solid '+t.line+';'+caps(9,t.muted,'letter-spacing:1.5px;line-height:1.6;')+'">'+content+'</span>';
    const ears=table([
      cell(ear(has(draft.issue)?'No. <span'+field(o,'issue')+'>'+lines(draft.issue)+'</span>':'VOL. I'),'text-align:left;'),
      cell(ear('PRICE ONE PENNY'),'text-align:right;')
    ]);
    const masthead='<div'+field(o,'paperName')+' style="margin:12px 0 0;font-family:'+LATIN_SERIF+';font-size:'+ms.mastheadSize+'px;font-weight:700;font-style:normal;letter-spacing:-1.5px;line-height:'+ms.mastheadLineHeight+';text-align:center;color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.paperName||'FOG & INK')+'</div>';
    const dateline=double(t,'14px 0 0')+table([
      cell('<span'+field(o,'location')+'>'+(has(draft.location)?lines(draft.location):'&nbsp;')+'</span>','width:33.333%;text-align:left;padding:7px 0;'+caps(10,t.ink,'letter-spacing:1px;overflow-wrap:anywhere;')),
      cell('EVENING EDITION','width:33.334%;text-align:center;padding:7px 0;'+caps(10,t.ink)),
      cell('<span'+field(o,'date')+'>'+(has(draft.date)?lines(draft.date):'&nbsp;')+'</span>','width:33.333%;text-align:right;padding:7px 0;'+caps(10,t.ink,'letter-spacing:1px;overflow-wrap:anywhere;'))
    ])+hair(t,'0');
    const top=ears+masthead+dateline+VIDEO_SLOT+headline(draft,t,o,'center','28px 0 0')+fleuron(t)+framed(image,draft,t)+columns(draft,t,o);
    return {frame:PLAIN,top,footer:finis(draft,t,o,'PRINTED &amp; PUBLISHED BY FOG &amp; INK'),
      chapter:'font-family:'+titleFont(draft)+';font-size:22px;font-weight:600;font-style:normal;line-height:1.5;letter-spacing:.3px;text-align:center;color:'+t.ink+';margin:0;overflow-wrap:anywhere;'};
  }

  /* ───────── B · 뮤직 → 음악회 프로그램 ───────── */
  function music(draft,t,image,o){
    const ms=L().mastheadSettings(draft),meta=metaParts(draft,o,'No. ');
    const bill='<div style="margin:0;padding:16px 14px 14px;border:3px double '+t.line+';text-align:center;"><div style="'+caps(10,t.muted,'letter-spacing:4px;')+'">PROGRAMME OF MUSIC</div><div'+field(o,'paperName')+' style="margin:6px 0 0;font-family:'+LATIN_SERIF+';font-size:'+ms.mastheadSize+'px;font-weight:600;font-style:normal;letter-spacing:-1px;line-height:'+ms.mastheadLineHeight+';color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.paperName||'FOG & INK')+'</div>'+(meta.length?fleuron(t,'&#9834;','10px 0 0')+'<div style="margin:8px 0 0;'+caps(10,t.muted,'letter-spacing:1.5px;overflow-wrap:anywhere;')+'">'+meta.join(' &nbsp;·&nbsp; ')+'</div>':'')+'</div>';
    const art=image?'<div style="margin:26px 0 0;text-align:center;"><div style="display:inline-block;width:100%;max-width:300px;margin:0;padding:4px;border:3px double '+t.line+';text-align:left;">'+cover(image,{...draft,musicCoverRounded:false})+'</div></div>':'';
    const rows=hasModels(draft)?'<div style="max-width:520px;margin:24px auto 10px;text-align:center;">'+modelRows(draft).map(([label,value,key])=>'<div style="margin:0;padding:3px 0;font-family:'+LATIN_SERIF+';font-size:13px;line-height:1.8;color:'+t.ink+';overflow-wrap:anywhere;"><span style="font-style:italic;color:'+t.muted+';">'+label+'</span> &nbsp;·&nbsp; <span'+field(o,key)+'>'+lines(String(value||'').trim()||'—')+'</span></div>').join('')+'</div>':'';
    return {frame:PLAIN,top:bill+VIDEO_SLOT+art+headline(draft,t,o,'center','24px 0 0')+fleuron(t)+rows,footer:finis(draft,t,o,'THE PROGRAMME ENDS'),
      chapter:'font-family:'+titleFont(draft)+';font-size:21px;font-weight:400;font-style:italic;line-height:1.5;text-align:center;color:'+t.ink+';margin:0;overflow-wrap:anywhere;'};
  }

  /* ───────── C · 다이어리 → 개인 일지 ───────── */
  function diary(draft,t,image,o){
    const ms=L().mastheadSettings(draft),font=bodyFamily(draft);
    const when=[['date',lines(draft.date)],['location',lines(draft.location)]].filter(([,v])=>v).map(([key,value])=>'<span'+field(o,key)+'>'+value+'</span>');
    const header='<div style="text-align:center;"><div style="'+caps(10,t.muted,'letter-spacing:4px;')+'">PRIVATE JOURNAL'+(has(draft.issue)?' &nbsp;·&nbsp; No. <span'+field(o,'issue')+'>'+lines(draft.issue)+'</span>':'')+'</div><div'+field(o,'paperName')+' style="margin:8px 0 0;font-family:'+LATIN_SERIF+';font-size:'+ms.mastheadSize+'px;font-weight:600;font-style:italic;letter-spacing:-1px;line-height:'+ms.mastheadLineHeight+';color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.paperName||'FOG & INK')+'</div>'+(when.length?'<div style="margin:6px 0 0;font-family:'+LATIN_SERIF+';font-size:13px;font-style:italic;line-height:1.8;color:'+t.muted+';overflow-wrap:anywhere;">'+when.join(', ')+'</div>':'')+'</div>'+fleuron(t,'&#10087;','14px 0 0');
    const scale=num(draft.diaryPhotoScale,30,100,80),gap=num(draft.diaryPhotoGap,0,160,48),side=num(draft.diaryPhotoSideGap,0,80,12),border=draft.diaryPhotoBorder===false?'0':'1px solid '+t.line;
    const photo=image?'<div style="width:'+scale+'%;margin:26px auto 0;padding:'+side+'px '+side+'px '+gap+'px;border:'+border+';background-color:'+L().diaryPhotoFrameColor(t,draft)+';">'+cover(image,draft)+'</div>':'';
    const tags=tagsOf(draft);
    const entry='<div style="margin:28px 0 0;">'+(has(draft.storyLabel)?'<div'+field(o,'storyLabel')+' style="margin:0 0 8px;font-family:'+LATIN_SERIF+';font-size:13px;font-style:italic;line-height:1.7;color:'+t.accent+';overflow-wrap:anywhere;">'+lines(draft.storyLabel)+'</div>':'')+'<div'+field(o,'title')+' style="font-family:'+(draft.bodyFont==='serif'?LATIN_SERIF:font)+';font-size:'+titleSize(draft)+'px;font-weight:600;font-style:normal;line-height:1.35;letter-spacing:-.8px;margin:0;color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.title||'제목 없는 이야기')+'</div>'+(has(draft.subtitle)?'<div'+field(o,'subtitle')+' style="margin:10px 0 0;font-family:'+font+';font-size:14px;font-style:italic;line-height:1.9;color:'+t.muted+';overflow-wrap:anywhere;">'+lines(draft.subtitle)+'</div>':'')+(tags.length?'<div'+field(o,'tags')+' style="margin:8px 0 0;font-family:'+LATIN_SERIF+';font-size:11px;font-style:italic;line-height:1.8;color:'+t.muted+';overflow-wrap:anywhere;">'+tags.map(tag=>esc(tag)).join(', ')+'</div>':'')+'</div>';
    const notes=hasModels(draft)?'<div style="margin:22px 0 8px;padding:10px 0;border:0;border-top:1px solid '+t.line+';border-bottom:1px solid '+t.line+';">'+modelRows(draft).map(([label,value,key])=>'<div style="margin:0;padding:2px 0;font-size:13px;line-height:1.7;overflow-wrap:anywhere;"><span style="display:inline-block;min-width:92px;vertical-align:top;font-family:'+LATIN_SERIF+';font-style:italic;color:'+t.muted+';">'+label+'</span><span'+field(o,key)+' style="font-family:'+font+';color:'+t.ink+';">'+lines(String(value||'').trim()||'—')+'</span></div>').join('')+'</div>':'';
    const name=String(draft.authorName||'').replace(/\s+/g,' ').trim().slice(0,60);
    const footer='<div style="margin:38px 0 0;">'+(name||o.preview?'<div style="text-align:right;font-family:'+LATIN_SERIF+';font-size:15px;font-style:italic;line-height:1.8;color:'+t.ink+';">'+(name?'— ':'')+'<span'+field(o,'authorName')+'>'+esc(name)+'</span></div>':'')+fleuron(t,'&#10087;','12px 0 0')+'<div style="margin:8px 0 0;text-align:center;"><a href="'+HOME+'" target="_blank" rel="noopener noreferrer" style="text-decoration:none;"><span style="'+caps(9,t.muted,'letter-spacing:3px;')+'">FOG &amp; INK</span></a></div></div>';
    return {frame:PLAIN,top:header+VIDEO_SLOT+photo+entry+notes,footer,
      chapter:'font-family:'+(draft.bodyFont==='serif'?LATIN_SERIF:font)+';font-size:20px;font-weight:400;font-style:italic;line-height:1.6;color:'+t.ink+';margin:0;overflow-wrap:anywhere;'};
  }

  /* ───────── D · 시네마 → 극장 플레이빌 ───────── */
  function cinema(draft,t,image,o){
    const ms=L().mastheadSettings(draft),align=['left','center','right'].includes(draft.cinemaMastheadAlign)?draft.cinemaMastheadAlign:'center',poster=L().cinemaPosterSize(draft),meta=metaParts(draft,o,'PROGRAMME No. ');
    const header='<div style="text-align:'+align+';'+caps(10,t.muted,'letter-spacing:4px;')+'">THE PRIVATE SCREENING</div><div'+field(o,'paperName')+' style="margin:8px 0 0;font-family:'+LATIN_SERIF+';font-size:'+ms.mastheadSize+'px;font-weight:600;font-style:normal;letter-spacing:1px;line-height:'+ms.mastheadLineHeight+';text-align:'+align+';color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.paperName||'FOG & INK')+'</div>'+double(t,'14px 0 0')+(meta.length?'<div style="padding:7px 0;text-align:center;'+caps(10,t.ink,'letter-spacing:1.5px;overflow-wrap:anywhere;')+'">'+meta.join(' &nbsp;·&nbsp; ')+'</div>'+hair(t,'0'):'');
    const art=image?'<div style="margin:30px 0 0;text-align:center;"><div style="display:inline-block;width:100%;max-width:'+(poster.width+14)+'px;margin:0;padding:4px;border:3px double '+t.line+';text-align:left;">'+cover(image,draft)+'</div></div>':'';
    const synopsis=has(draft.filmSynopsis)?'<div'+field(o,'filmSynopsis')+' style="max-width:540px;margin:16px auto 0;font-family:'+bodyFamily(draft)+';font-size:14px;line-height:2;text-align:center;color:'+t.ink+';overflow-wrap:anywhere;">'+lines(draft.filmSynopsis)+'</div>':'';
    const credits=hasModels(draft)?'<div style="margin:26px 0 10px;">'+fleuron(t,'&#10022;','0 0 10px')+modelRows(draft).map(([label,value,key])=>table([
      cell(label.toUpperCase(),'width:50%;padding:3px 12px 3px 0;text-align:right;vertical-align:baseline;'+caps(9,t.muted)),
      cell('<span'+field(o,key)+'>'+lines(String(value||'').trim()||'—')+'</span>','width:50%;padding:3px 0 3px 12px;text-align:left;vertical-align:baseline;font-family:'+LATIN_SERIF+';font-size:13px;line-height:1.8;color:'+t.ink+';overflow-wrap:anywhere;')
    ])).join('')+'</div>':'';
    return {frame:PLAIN,top:header+VIDEO_SLOT+art+headline(draft,t,o,'center','26px 0 0')+synopsis+credits,footer:finis(draft,t,o,'FINIS'),
      chapter:'font-family:'+titleFont(draft)+';font-size:21px;font-weight:600;font-style:normal;line-height:1.6;letter-spacing:.5px;text-align:center;color:'+t.ink+';margin:0;overflow-wrap:anywhere;'};
  }

  /* ───────── E · 여정 → 여행 일지 ───────── */
  function journey(draft,t,image,o){
    const size=num(draft.journeyMastheadSize,12,100,18),lh=L().mastheadSettings(draft).mastheadLineHeight;
    const header=table([
      cell('<div'+field(o,'paperName')+' style="font-family:'+LATIN_SERIF+';font-size:'+size+'px;font-weight:600;line-height:'+lh+';letter-spacing:.5px;color:'+t.ink+';overflow-wrap:anywhere;">'+(has(draft.paperName)?lines(draft.paperName):'&nbsp;')+'</div>','vertical-align:bottom;text-align:left;padding:0 12px 6px 0;'),
      cell('A TRAVELLER&#39;S JOURNAL','width:1%;white-space:nowrap;vertical-align:bottom;text-align:right;padding:0 0 8px;'+caps(9,t.muted,'letter-spacing:3px;'))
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
    let roman='',rest=number;
    for(const [value,mark] of [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']])while(rest>=value){roman+=mark;rest-=value;}
    return '<span aria-hidden="true" style="display:inline-block;margin:0 12px 0 0;vertical-align:baseline;font-family:'+LATIN_SERIF+';font-size:12px;font-weight:400;font-style:normal;letter-spacing:2px;color:'+t.accent+';">ENTRY '+roman+'.</span>'+titleHTML;
  }
  const api={NAMES,pieces,pageHTML,frameStyle,chapterTitleStyle,chapterLabelHTML};
  root.FogLayoutsB=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
