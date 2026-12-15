/* Editor chrome only. Publication rendering and export remain in app.js/logic.js. */
(()=>{
  'use strict';
  const byId=id=>document.getElementById(id),editor=byId('editor'),form=byId('editor-form');
  if(!editor||!form)return;
  document.body.classList.add('editor-desktop');
  byId('editor-theme-btn').setAttribute('aria-label','편집기 다크 모드');
  const make=(tag,attrs={},text='')=>{const node=document.createElement(tag);for(const [key,value]of Object.entries(attrs))node.setAttribute(key,value);node.textContent=text;return node;};
  const chevron=()=>{const span=make('span',{'aria-hidden':'true',class:'ui-section-chevron'});span.innerHTML='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m4 6 4 4 4-4"/></svg>';return span;};
  const intro=editor.querySelector('.editor-intro');
  intro.replaceChildren(make('h1',{},'편집 설정'),make('p',{},'설정은 지면에 바로 반영됩니다.'));
  const save=editor.querySelector('.save-status');
  document.querySelector('.header-caption').replaceWith(save);
  const tabs=make('div',{class:'inspector-tabs',role:'tablist','aria-label':'편집 설정'});
  const configs=[
    {key:'paper',label:'지면',note:'신문 정보와 이야기의 서식을 정합니다.',nodes:[form.querySelector('.layout-picker'),byId('title-editor'),byId('paper-settings')]},
    {key:'scene',label:'연출',note:'사진의 크기와 구도, 영상 배치를 조절합니다.',nodes:[form.querySelector('details'),byId('risu-image-settings')]},
    {key:'characters',label:'캐릭터',note:'인물 소개를 편집하고 화살표로 순서를 바꿉니다.',nodes:[byId('characters-editor')]},
    {key:'palette',label:'팔레트',note:'지면과 글자에 어울리는 색을 고릅니다.',nodes:[byId('palette-settings')]}
  ];
  const titles={'title-editor':'신문 정보','paper-settings':'작품과 지면','characters-editor':'인물 소개','palette-settings':'색상 선택','risu-image-settings':'채팅 이미지'};
  for(const config of configs){
    const button=make('button',{type:'button',id:'inspector-tab-'+config.key,role:'tab','aria-controls':'inspector-panel-'+config.key,'aria-selected':'false',tabindex:'-1'},config.label);
    tabs.append(button);
    const panel=make('div',{id:'inspector-panel-'+config.key,class:'inspector-panel',role:'tabpanel','aria-labelledby':button.id});
    panel.hidden=true;panel.append(make('p',{class:'inspector-note'},config.note));
    for(const node of config.nodes.filter(Boolean)){
      if(node.tagName==='DETAILS'){
        node.open=true;node.dataset.uiSection='';
        if(titles[node.id])node.querySelector('summary').replaceChildren(make('span',{},titles[node.id]),chevron());
      }
      panel.append(node);
    }
    form.append(panel);
    button.addEventListener('click',()=>selectInspector(config.key));
  }
  intro.after(tabs);
  const shortcuts=form.querySelector('.editor-shortcuts');form.append(shortcuts);
  const bodyTab=byId('tab-body');if(bodyTab)bodyTab.textContent='본문';
  // Keep the existing help text available without occupying the preview on every visit.
  const help=byId('preview-edit-help');
  if(help){const fold=make('details',{class:'ui-preview-help'});fold.append(make('summary',{},'미리보기 편집 안내'));help.before(fold);fold.append(help);}
  const footer=editor.querySelector('.editor-footer');
  const characterCount=make('output',{id:'body-character-count','aria-label':'전체 챕터 본문 글자 수, 공백과 줄바꿈 포함'});
  const countRow=make('p',{class:'ui-body-count',title:'전체 챕터의 본문을 합산합니다. 공백과 줄바꿈을 포함합니다.'});
  const characterCountNoSpaces=make('output',{id:'body-character-count-no-spaces','aria-label':'전체 챕터 본문 글자 수, 공백 제외'});
  const noSpacesRow=make('p',{class:'ui-body-count',title:'띄어쓰기, 줄바꿈, 탭 등 공백 문자를 제외합니다.'});
  countRow.append(make('span',{},'본문 글자 수'),characterCount);
  noSpacesRow.append(make('span',{},'공백 제외'),characterCountNoSpaces);
  const countGroup=make('div',{class:'ui-body-counts'});countGroup.append(countRow,noSpacesRow);footer.prepend(countGroup);
  function refreshCharacterCount(){
    const bodies=[draft.body,...draft.sections.map(section=>section.body)].map(body=>String(body||'').replace(/\r\n?/g,'\n'));
    const count=bodies.reduce((total,body)=>total+Array.from(body).length,0);
    const noSpaces=bodies.reduce((total,body)=>total+Array.from(body.replace(/\s/g,'')).length,0);
    characterCount.textContent=count.toLocaleString('ko-KR')+'자';
    characterCountNoSpaces.textContent=noSpaces.toLocaleString('ko-KR')+'자';
  }
  editor.querySelector('.editor-signoff')?.remove();editor.querySelector('.editor-ornament')?.remove();
  const mobileButton=make('button',{type:'button',id:'inspector-mobile-toggle','aria-label':'편집 설정 열기','aria-controls':'editor','aria-expanded':'false',class:'inspector-mobile-toggle'},'편집 설정 열기');
  document.querySelector('.workspace-nav').after(mobileButton);
  const closeButton=make('button',{type:'button',class:'inspector-mobile-close','aria-label':'편집 설정 닫기'},'완료');intro.append(closeButton);
  const narrow=window.matchMedia('(max-width:600px)');
  function setMobileOpen(open){
    document.body.classList.toggle('inspector-open',open);
    mobileButton.setAttribute('aria-expanded',String(open));mobileButton.textContent=open?'편집 설정 닫기':'편집 설정 열기';
    mobileButton.setAttribute('aria-label',mobileButton.textContent);
    if(narrow.matches)editor.hidden=!open;else editor.hidden=false;
  }
  mobileButton.addEventListener('click',()=>{const open=!document.body.classList.contains('inspector-open');if(open&&document.body.classList.contains('reading-mode'))byId('reading-btn').click();setMobileOpen(open);if(open)tabs.querySelector('[aria-selected="true"]').focus();});
  closeButton.addEventListener('click',()=>{setMobileOpen(false);mobileButton.focus();});
  shortcuts.addEventListener('click',event=>{if(narrow.matches&&event.target.closest('button'))setMobileOpen(false);});
  editor.addEventListener('keydown',event=>{if(event.key==='Escape'&&narrow.matches){setMobileOpen(false);mobileButton.focus();}});
  narrow.addEventListener('change',()=>setMobileOpen(false));setMobileOpen(false);
  function selectInspector(key){
    for(const config of configs){const active=config.key===key,button=byId('inspector-tab-'+config.key);button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;byId('inspector-panel-'+config.key).hidden=!active;}
    editor.dataset.inspectorTab=key;
  }
  tabs.addEventListener('keydown',event=>{
    const current=configs.findIndex(config=>byId('inspector-tab-'+config.key)===event.target);if(current<0)return;
    let index;if(event.key==='ArrowRight')index=(current+1)%configs.length;else if(event.key==='ArrowLeft')index=(current+configs.length-1)%configs.length;else if(event.key==='Home')index=0;else if(event.key==='End')index=configs.length-1;else return;
    event.preventDefault();selectInspector(configs[index].key);byId('inspector-tab-'+configs[index].key).focus();
  });
  selectInspector('paper');
  // Numeric companions dispatch the original range events; there is only one saved value.
  const numbers=new Map();
  function mountNumbers(){
    for(const range of editor.querySelectorAll('input[type="range"]')){
      if(numbers.has(range))continue;
      const row=make('div',{class:'ui-range-row'}),number=make('input',{type:'number',class:'ui-range-number','aria-label':(editor.querySelector('label[for="'+range.id+'"]')?.firstChild?.textContent.trim()||'값')+' (숫자)'});
      range.before(row);row.append(range,number);numbers.set(range,number);
      const sync=()=>{number.min=range.min;number.max=range.max;number.step=range.step||'1';number.disabled=range.disabled;if(document.activeElement!==number)number.value=range.value;};
      const apply=(commit=false)=>{
        if(number.value===''||!Number.isFinite(number.valueAsNumber))return;
        if(!commit&&(number.valueAsNumber<Number(range.min)||number.valueAsNumber>Number(range.max)))return;
        range.value=number.value;if(commit)number.value=range.value;range.dispatchEvent(new Event('input',{bubbles:true}));range.dispatchEvent(new Event('change',{bubbles:true}));
      };
      number.addEventListener('input',()=>apply());number.addEventListener('change',()=>{apply(true);number.value=range.value;});number.addEventListener('blur',()=>number.value=range.value);
      range.addEventListener('input',()=>{if(document.activeElement!==number)number.value=range.value;sync();});sync();
    }
    for(const [range,number]of numbers){if(!range.isConnected){numbers.delete(range);continue;}number.min=range.min;number.max=range.max;number.step=range.step||'1';if(document.activeElement!==number)number.value=range.value;}
  }
  function refreshCharacters(){
    for(const panel of byId('character-editors').querySelectorAll('[data-character-index]')){
      const summary=panel.querySelector('summary');let thumb=summary.querySelector('.ui-character-thumb');
      if(!thumb){thumb=make('span',{class:'ui-character-thumb','aria-hidden':'true'});summary.prepend(thumb);}
      // Read the already-rendered portrait, including the plugin's source selection.
      const index=Number(panel.dataset.characterIndex),portrait=byId('characters-view').querySelector('[data-character-index="'+index+'"] .character-portrait');
      const src=portrait?.querySelector('img')?.getAttribute('src');
      const background=portrait?getComputedStyle(portrait).backgroundImage:'none';
      if(src){let img=thumb.querySelector('img');if(!img){img=make('img',{alt:'',loading:'lazy'});thumb.replaceChildren(img);}if(img.getAttribute('src')!==src)img.src=src;thumb.style.backgroundImage='none';}
      else{thumb.replaceChildren();thumb.style.backgroundImage=background;thumb.textContent=background==='none'?String(index+1):'';}
    }
  }
  const search=make('input',{id:'ui-palette-search',type:'search',placeholder:'팔레트 이름 또는 작품 검색',autocomplete:'off'});
  const searchLabel=make('label',{for:search.id},'팔레트 검색'),searchNote=make('p',{class:'ui-search-status',role:'status','aria-live':'polite'});
  const paletteFields=byId('palette-settings').querySelector('.field-group');const COLOR_FAMILIES=[['검정','#1f1e1d'],['흰색','#f7f4ec'],['회색','#9d9c98'],['갈색','#7b5638'],['빨강','#b8433a'],['주황','#df8a45'],['노랑','#e6c653'],['초록','#5f9660'],['청록','#3b9895'],['파랑','#4370c0'],['보라','#8560b5'],['분홍','#e59bb4']];
  const colorFilter=make('div',{class:'ui-color-filter',role:'group','aria-label':'분위기 색으로 팔레트 찾기'});
  for(const [name,swatch]of COLOR_FAMILIES){
    const chip=make('button',{type:'button',class:'ui-color-chip','data-color':name,'aria-pressed':'false'});
    const dot=make('span',{class:'ui-color-dot','aria-hidden':'true'});dot.style.background=swatch;chip.append(dot,document.createTextNode(name));
    chip.addEventListener('click',()=>{search.dataset.color=search.dataset.color===name?'':name;for(const other of colorFilter.children)other.setAttribute('aria-pressed',String(other.dataset.color===search.dataset.color));filterPalettes();});
    colorFilter.append(chip);
  }
  paletteFields.prepend(searchLabel,search,colorFilter,searchNote);
  /* Colour families describe a palette's overall mood, not just its paper: every colour votes for its hue
     (weighted by chroma and by how much of the page it covers). Palettes whose colours stay quiet count as
     black, white or grey by their paper, and also join their faint hue; a strong second hue joins too. */
  const familyCache=new Map();
  const toLch=hex=>{
    const lin=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4},[r,g,bl]=[1,3,5].map(i=>lin(parseInt(hex.slice(i,i+2),16)));
    const f=t=>t>.008856?Math.cbrt(t):7.787*t+16/116,X=f((r*.4124+g*.3576+bl*.1805)/.95047),Y=f(r*.2126+g*.7152+bl*.0722),Z=f((r*.0193+g*.1192+bl*.9505)/1.08883);
    const a=500*(X-Y),b2=200*(Y-Z);return [116*Y-16,Math.hypot(a,b2),(Math.atan2(b2,a)*180/Math.PI+360)%360];
  };
  const hueFamily=(l,c,h)=>{if(h>=40&&h<100&&(l<48||(c<25&&l<75)))return '갈색';if(h>=330||h<20)return l>=55?'분홍':'빨강';if(h<48)return l>=72&&c<40?'분홍':'빨강';return h<70?'주황':h<105?'노랑':h<165?'초록':h<225?'청록':h<295?'파랑':'보라';};
  function paletteFamilies(key){
    if(familyCache.has(key))return familyCache.get(key);
    const t=FogLogic.THEMES[key]||{},isHex=v=>/^#[0-9a-f]{6}$/i.test(v||''),votes={};let paper=null;
    for(const [hex,weight]of [[t.bg,1.2],[t.dialogueAccent||t.accent,1],[t.thoughtAccent,.7],[t.line,.5],[t.ink,.3]]){
      if(!isHex(hex))continue;const [l,c,h]=toLch(hex);if(hex===t.bg)paper=l;if(c<6)continue;
      const name=hueFamily(l,c,h);votes[name]=(votes[name]||0)+Math.min(c,60)*weight;
    }
    const ranked=Object.entries(votes).sort((x,y)=>y[1]-x[1]),neutral=paper==null?'회색':paper<=30?'검정':paper>=85?'흰색':'회색';
    let result;
    if(!ranked.length||ranked[0][1]<30)result=ranked.length&&ranked[0][1]>=12?[neutral,ranked[0][0]]:[neutral];
    else{result=[ranked[0][0]];if(ranked[1]&&ranked[1][1]>=ranked[0][1]*.75)result.push(ranked[1][0]);}
    familyCache.set(key,result);return result;
  }
  const gallery=byId('palette-gallery');
  for(const [key,name]of [['custom','커스텀 · 색 지정 지면'],['transparent','커스텀 · 투명 지면']]){
    const button=make('button',{type:'button',class:'ui-search-shortcut','data-category':'커스텀 팔레트'},name);
    button.hidden=true;button.addEventListener('click',()=>{search.value='';filterPalettes();selectPalette(key,'커스텀 팔레트');});gallery.append(button);
  }
  let previousSearch='';const seriesOpen=new Map();
  function filterPalettes(){
    const query=search.value.trim().toLocaleLowerCase(),color=search.dataset.color||'',active=!!query||!!color;let count=0;
    renderPalettePicker();paletteFields.classList.toggle('is-searching',active);
    for(const card of gallery.querySelectorAll('.palette-card-wrap')){
      const text=(card.textContent+' '+(card.closest('[data-series]')?.dataset.series||'')+' '+card.dataset.category).toLocaleLowerCase(),match=(!query||text.includes(query))&&(!color||paletteFamilies(card.querySelector('[data-paper]')?.dataset.paper).includes(color));
      card.classList.toggle('ui-search-miss',!match);if(match&&!card.closest('#favorite-palette-list'))count++;
    }
    for(const series of gallery.querySelectorAll('.palette-series')){
      if(active&&!previousSearch)seriesOpen.set(series,series.open);
      const hasMatch=!!series.querySelector('.palette-card-wrap:not(.ui-search-miss)');series.classList.toggle('ui-search-miss',active&&!hasMatch);
      if(active&&hasMatch)series.open=true;else if(!active&&previousSearch&&seriesOpen.has(series))series.open=seriesOpen.get(series);
    }
    for(const heading of gallery.querySelectorAll('.palette-gallery-heading')){
      const hasMatch=Array.from(gallery.querySelectorAll('.palette-card-wrap:not(.ui-search-miss)')).some(card=>card.dataset.category===heading.dataset.category&&!card.closest('#favorite-palette-list'));
      heading.classList.toggle('ui-search-miss',active&&!hasMatch);
    }
    for(const button of gallery.querySelectorAll('.ui-search-shortcut')){
      button.hidden=!query||!!color||!button.textContent.toLocaleLowerCase().includes(query);if(!button.hidden)count++;
    }
    searchNote.textContent=color?(count?count+'개의 '+color+' 분위기의 팔레트'+(query?' · 검색어 포함':''):(query?'검색어와 '+color+' 분위기에 함께 맞는 팔레트가 없습니다.':color+' 분위기의 팔레트가 없습니다.')):query?(count?count+'개의 팔레트 · 전체 분류에서 검색':'검색 결과가 없습니다. 다른 이름이나 작품명을 입력하세요.'):'모든 분류에서 팔레트 이름과 작품명을 검색합니다.';
    previousSearch=active?query+'|'+color:'';
  }
  search.addEventListener('input',filterPalettes);
  byId('palette-category-switch').addEventListener('click',filterPalettes);
  // The gallery replaces only its favorite cards, so observe child changes, not styles.
  new MutationObserver(filterPalettes).observe(byId('palette-gallery'),{childList:true,subtree:true});
  // Quick left/right buttons retain the original select for compatibility and keyboard use.
  const side=byId('cinema-poster-side');
  const sideButtons=make('div',{class:'ui-side-picker',role:'group','aria-label':'포스터 위치'});
  for(const [value,label]of [['left','사진 왼쪽'],['right','사진 오른쪽']]){
    const button=make('button',{type:'button','data-poster-side':value},label);
    button.addEventListener('click',()=>{side.value=value;side.dispatchEvent(new Event('input',{bubbles:true}));side.dispatchEvent(new Event('change',{bubbles:true}));});sideButtons.append(button);
  }
  side.after(sideButtons);side.hidden=true;
  function refresh(){
    mountNumbers();refreshCharacters();filterPalettes();refreshCharacterCount();
    sideButtons.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.posterSide===side.value)));
  }
  globalThis.FogEditorUI={refresh,refreshCharacterCount};refresh();
  new MutationObserver(()=>{mountNumbers();refreshCharacters();}).observe(byId('character-editors'),{childList:true});
})();
