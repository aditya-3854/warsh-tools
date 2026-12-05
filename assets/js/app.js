const tools = [
{id:"word",name:"Word Counter",desc:"Count words, characters, sentences and paragraphs.",cat:"text",icon:"T",tag:"Text"},
{id:"case",name:"Case Converter",desc:"Switch text between uppercase, lowercase and title case.",cat:"text",icon:"Aa",tag:"Text"},
{id:"spaces",name:"Remove Extra Spaces",desc:"Clean repeated spaces and tidy up text.",cat:"text",icon:"↔",tag:"Text"},
{id:"duplicates",name:"Duplicate Line Remover",desc:"Remove repeated lines from any text.",cat:"text",icon:"≡",tag:"Text"},
{id:"slug",name:"Text to Slug",desc:"Create a clean URL-friendly slug.",cat:"text",icon:"#",tag:"Text"},
{id:"json",name:"JSON Formatter",desc:"Format and validate JSON data.",cat:"developer",icon:"{}",tag:"Developer"},
{id:"base64",name:"Base64 Encoder / Decoder",desc:"Encode text or decode Base64 strings.",cat:"developer",icon:"64",tag:"Developer"},
{id:"url",name:"URL Encoder / Decoder",desc:"Encode or decode URL components.",cat:"developer",icon:"↗",tag:"Developer"},
{id:"html",name:"HTML Formatter",desc:"Indent and tidy basic HTML markup.",cat:"developer",icon:"</>",tag:"Developer"},
{id:"qr",name:"QR Code Generator",desc:"Create a QR code from text or a website link.",cat:"utility",icon:"▦",tag:"Utility"},
{id:"password",name:"Password Generator",desc:"Generate a random password in your browser.",cat:"utility",icon:"⚿",tag:"Utility"},
{id:"imgcompress",name:"Image Compressor",desc:"Reduce image file size using browser canvas.",cat:"image",icon:"▧",tag:"Image"},
{id:"imgresize",name:"Image Resizer",desc:"Resize an image to your chosen dimensions.",cat:"image",icon:"⤢",tag:"Image"},
{id:"imgcrop",name:"Image Cropper",desc:"Crop an image by selecting output dimensions.",cat:"image",icon:"▣",tag:"Image"},
{id:"jpgpng",name:"JPG to PNG",desc:"Convert JPG images into PNG format.",cat:"image",icon:"PNG",tag:"Image"},
{id:"pngjpg",name:"PNG to JPG",desc:"Convert PNG images into JPG format.",cat:"image",icon:"JPG",tag:"Image"},
{id:"imgpdf",name:"Image to PDF",desc:"Turn one or more images into a PDF.",cat:"pdf",icon:"▤",tag:"PDF"},
{id:"pdfmerge",name:"PDF Merger",desc:"Combine multiple PDF files into one.",cat:"pdf",icon:"＋",tag:"PDF"},
{id:"pdfsplit",name:"PDF Splitter",desc:"Extract a page range into a new PDF.",cat:"pdf",icon:"↗",tag:"PDF"},
{id:"pdftoimg",name:"PDF to Images",desc:"Render PDF pages as downloadable PNG images.",cat:"pdf",icon:"▧",tag:"PDF"}
];
const $ = s => document.querySelector(s);
const grid=$("#toolsGrid"), modal=$("#toolModal"), workspace=$("#toolWorkspace");
let activeTool=null, selectedFiles=[];
const catNames={pdf:"PDF TOOLS",image:"IMAGE TOOLS",text:"TEXT TOOLS",developer:"DEVELOPER TOOLS",utility:"UTILITIES"};
function renderTools(){
 const q=$("#searchInput").value.trim().toLowerCase(), cat=$(".category-tab.active")?.dataset.category||"all";
 const filtered=tools.filter(t=>(cat==="all"||t.cat===cat)&&(!q||(t.name+" "+t.desc+" "+t.cat).toLowerCase().includes(q)));
 grid.innerHTML=filtered.map(t=>`<article class="tool-card" data-id="${t.id}" tabindex="0"><div class="tool-icon">${t.icon}</div><h3>${t.name}</h3><p>${t.desc}</p><span class="tool-tag">${t.tag}</span></article>`).join("");
 $("#visibleCount").textContent=filtered.length;$("#emptyState").classList.toggle("hidden",filtered.length!==0);
}
function showToast(s){const el=$("#toast");el.textContent=s;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400)}
function openTool(id){
 activeTool=tools.find(t=>t.id===id);if(!activeTool)return;
 $("#modalTitle").textContent=activeTool.name;$("#modalDescription").textContent=activeTool.desc;$("#modalCategory").textContent=catNames[activeTool.cat];
 $("#toolStatus").textContent="Ready to use";workspace.innerHTML=toolMarkup(id);modal.classList.remove("hidden");document.body.style.overflow="hidden";
}
function closeTool(){modal.classList.add("hidden");document.body.style.overflow="";activeTool=null;selectedFiles=[]}
function textArea(label="Enter your text",value=""){return `<label class="field-label">${label}</label><textarea class="tool-textarea" id="mainText" placeholder="Type or paste here...">${value}</textarea>`}
function fileInput(accept,multiple=false){return `<div class="file-drop"><p>Choose ${multiple?"file(s)":"a file"} from your device</p><input id="fileInput" type="file" accept="${accept}" ${multiple?"multiple":""}></div>`}
function buttons(items){return `<div class="tool-actions">${items.map((x,i)=>`<button class="action-btn ${i?"secondary":""}" data-action="${x[0]}">${x[1]}</button>`).join("")}</div>`}
function toolMarkup(id){
 switch(id){
 case "word":return textArea()+`<div class="result-box" id="result">Words: 0 · Characters: 0 · Sentences: 0 · Paragraphs: 0</div>`;
 case "case":return textArea()+buttons([["upper","UPPERCASE"],["lower","lowercase"],["title","Title Case"],["sentence","Sentence case"]])+`<div class="result-box" id="result"></div>`;
 case "spaces":case "duplicates":case "slug":return textArea()+buttons([[id==="spaces"?"clean":id==="duplicates"?"dedupe":"slug","Process text"],["copy","Copy result"]])+`<div class="result-box" id="result"></div>`;
 case "json":return textArea("Paste JSON here")+buttons([["format","Format JSON"],["minify","Minify JSON"],["copy","Copy result"]])+`<div class="result-box" id="result"></div>`;
 case "base64":return textArea()+buttons([["encode","Encode"],["decode","Decode"],["copy","Copy result"]])+`<div class="result-box" id="result"></div>`;
 case "url":return textArea()+buttons([["urlencode","Encode URL"],["urldecode","Decode URL"],["copy","Copy result"]])+`<div class="result-box" id="result"></div>`;
 case "html":return textArea("Paste HTML markup")+buttons([["htmlformat","Format HTML"],["copy","Copy result"]])+`<div class="result-box" id="result"></div>`;
 case "password":return `<label class="field-label">Password length</label><input class="tool-input" id="passLength" type="number" min="8" max="64" value="18"><label class="field-label" style="margin-top:14px"><input type="checkbox" id="passSymbols" checked> Include symbols</label>${buttons([["password","Generate password"],["copy","Copy result"]])}<div class="result-box" id="result"></div>`;
 case "qr":return `<label class="field-label">Text or URL for QR code</label><input class="tool-input" id="qrText" placeholder="https://example.com">${buttons([["qr","Generate QR code"]])}<div id="qrOutput" class="result-box"></div>`;
 case "imgcompress":return fileInput("image/*")+`<label class="field-label" style="margin-top:14px">Quality: <span id="qualityVal">75%</span></label><input id="quality" type="range" min="20" max="95" value="75" style="width:100%">${buttons([["compress","Compress image"]])}<div class="result-box" id="result"></div>`;
 case "imgresize":return fileInput("image/*")+`<div class="field-row"><div><label class="field-label">Width (px)</label><input class="tool-input" id="imgWidth" type="number" value="800"></div><div><label class="field-label">Height (px)</label><input class="tool-input" id="imgHeight" type="number" value="600"></div></div><label><input type="checkbox" id="keepRatio" checked> Keep aspect ratio</label>${buttons([["resize","Resize and download"]])}<div class="result-box" id="result"></div>`;
 case "imgcrop":return fileInput("image/*")+`<p class="field-label">Enter crop size. The crop is taken from the image's top-left corner.</p><div class="field-row"><input class="tool-input" id="cropWidth" type="number" value="500" placeholder="Width"><input class="tool-input" id="cropHeight" type="number" value="500" placeholder="Height"></div>${buttons([["crop","Crop and download"]])}<div class="result-box" id="result"></div>`;
 case "jpgpng":case "pngjpg":return fileInput("image/*")+buttons([["convert","Convert and download"]])+`<div class="result-box" id="result"></div>`;
 case "imgpdf":return fileInput("image/*",true)+buttons([["imgpdf","Create PDF"]])+`<div class="result-box" id="result"></div>`;
 case "pdfmerge":return fileInput("application/pdf",true)+buttons([["pdfmerge","Merge PDFs"]])+`<div class="result-box" id="result"></div>`;
 case "pdfsplit":return fileInput("application/pdf")+`<label class="field-label" style="margin-top:14px">Pages to extract (e.g. 1-3,5)</label><input class="tool-input" id="pages" placeholder="1-3">${buttons([["pdfsplit","Extract pages"]])}<div class="result-box" id="result"></div>`;
 case "pdftoimg":return fileInput("application/pdf")+buttons([["pdftoimg","Convert pages to PNG"]])+`<div class="result-box" id="result"></div>`;
 }
}
function getText(){return $("#mainText")?.value||""}
function setResult(s){const r=$("#result");if(r)r.textContent=s}
function downloadBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500)}
async function getImage(file){return new Promise((resolve,reject)=>{const img=new Image(),url=URL.createObjectURL(file);img.onload=()=>{URL.revokeObjectURL(url);resolve(img)};img.onerror=reject;img.src=url})}
function canvasBlob(canvas,type="image/png",quality=.85){return new Promise(resolve=>canvas.toBlob(resolve,type,quality))}
async function runAction(action){
 const id=activeTool.id;try{
 if(id==="word"){const t=getText();$("#result").textContent=`Words: ${(t.trim().match(/\S+/g)||[]).length}\nCharacters: ${t.length}\nCharacters (no spaces): ${t.replace(/\s/g,"").length}\nSentences: ${(t.match(/[.!?]+(?=\s|$)/g)||[]).length}\nParagraphs: ${t.trim()?t.trim().split(/\n\s*\n/).length:0}`;return}
 if(["upper","lower","title","sentence"].includes(action)){let t=getText();if(action==="upper")t=t.toUpperCase();if(action==="lower")t=t.toLowerCase();if(action==="title")t=t.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());if(action==="sentence")t=t.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g,c=>c.toUpperCase());$("#result").textContent=t;return}
 if(action==="clean"){setResult(getText().replace(/[ \t]+/g," ").replace(/ *\n */g,"\n").trim());return}
 if(action==="dedupe"){setResult([...new Set(getText().split(/\r?\n/))].join("\n"));return}
 if(action==="slug"){setResult(getText().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""));return}
 if(action==="format"||action==="minify"){const obj=JSON.parse(getText());setResult(action==="format"?JSON.stringify(obj,null,2):JSON.stringify(obj));return}
 if(action==="encode"){setResult(btoa(unescape(encodeURIComponent(getText()))));return}
 if(action==="decode"){setResult(decodeURIComponent(escape(atob(getText().trim()))));return}
 if(action==="urlencode"){setResult(encodeURIComponent(getText()));return}
 if(action==="urldecode"){setResult(decodeURIComponent(getText()));return}
 if(action==="htmlformat"){const t=getText().replace(/>\s*</g,"><").replace(/></g,">\n<");let depth=0;setResult(t.split("\n").map(line=>{if(/^<\/(div|section|article|ul|ol|li|p|h[1-6]|main|header|footer|nav|form|table|tr|body|html)/i.test(line))depth=Math.max(0,depth-1);const out="  ".repeat(depth)+line;if(/^<(div|section|article|ul|ol|li|p|h[1-6]|main|header|footer|nav|form|table|tr|body|html)(\s|>)/i.test(line)&&!/\/>$/.test(line))depth++;return out}).join("\n"));return}
 if(action==="copy"){const value=$("#result")?.textContent||"";if(!value)return showToast("Nothing to copy yet");await navigator.clipboard.writeText(value);showToast("Copied to clipboard");return}
 if(action==="password"){const n=Math.max(8,Math.min(64,Number($("#passLength").value)||18)),chars="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789"+($("#passSymbols").checked?"!@#$%&*_-+=":"");const bytes=new Uint32Array(n);crypto.getRandomValues(bytes);setResult(Array.from(bytes,x=>chars[x%chars.length]).join(""));return}
 if(action==="qr"){const v=$("#qrText").value.trim();if(!v)return showToast("Enter text or a URL first");const out=$("#qrOutput");out.innerHTML="";new QRCode(out,{text:v,width:200,height:200,colorDark:"#101426",colorLight:"#ffffff"});return}
 const file=$("#fileInput")?.files?.[0],filesList=[...($("#fileInput")?.files||[])];if(!file)return showToast("Please choose a file first");
 if(["compress","resize","crop","convert"].includes(action)){const img=await getImage(file),c=document.createElement("canvas"),ctx=c.getContext("2d");let w=img.naturalWidth,h=img.naturalHeight;
 if(action==="resize"){w=Math.max(1,Number($("#imgWidth").value)||w);h=Math.max(1,Number($("#imgHeight").value)||h);if($("#keepRatio").checked){const ratio=Math.min(w/img.width,h/img.height);w=Math.round(img.width*ratio);h=Math.round(img.height*ratio)}}
 if(action==="crop"){w=Math.min(w,Math.max(1,Number($("#cropWidth").value)||w));h=Math.min(h,Math.max(1,Number($("#cropHeight").value)||h))}
 c.width=w;c.height=h;ctx.drawImage(img,0,0,action==="crop"?w:img.width,action==="crop"?h:img.height,0,0,w,h);
 let type=action==="convert"?(id==="jpgpng"?"image/png":"image/jpeg"):(id==="imgcompress"?"image/jpeg":"image/png");const q=action==="compress"?Number($("#quality").value)/100:.9;const blob=await canvasBlob(c,type,q);downloadBlob(blob,`warsh-${id}.${type==="image/png"?"png":"jpg"}`);setResult(`Done. Original: ${(file.size/1024).toFixed(1)} KB · New: ${(blob.size/1024).toFixed(1)} KB`);return}
 if(!window.PDFLib)throw Error("PDF library did not load. Check your internet connection and reload.");
 if(action==="imgpdf"){const pdf=await PDFLib.PDFDocument.create();for(const f of filesList){const bytes=await f.arrayBuffer();let im;if(f.type==="image/png")im=await pdf.embedPng(bytes);else im=await pdf.embedJpg(bytes);const page=pdf.addPage([im.width,im.height]);page.drawImage(im,{x:0,y:0,width:im.width,height:im.height})}downloadBlob(new Blob([await pdf.save()],{type:"application/pdf"}),"warsh-images.pdf");setResult("Your PDF has been created.");return}
 if(action==="pdfmerge"){const out=await PDFLib.PDFDocument.create();for(const f of filesList){const src=await PDFLib.PDFDocument.load(await f.arrayBuffer());const pages=await out.copyPages(src,src.getPageIndices());pages.forEach(p=>out.addPage(p))}downloadBlob(new Blob([await out.save()],{type:"application/pdf"}),"warsh-merged.pdf");setResult(`Merged ${filesList.length} PDF files.`);return}
 if(action==="pdfsplit"){const src=await PDFLib.PDFDocument.load(await file.arrayBuffer()),out=await PDFLib.PDFDocument.create(),total=src.getPageCount(),set=new Set();for(const part of $("#pages").value.split(",")){const [a,b]=part.trim().split("-").map(Number);if(!a)continue;for(let p=a;p<=(b||a);p++)if(p>=1&&p<=total)set.add(p-1)}const indices=[...set].sort((a,b)=>a-b);if(!indices.length)throw Error(`Enter valid page numbers between 1 and ${total}.`);const pages=await out.copyPages(src,indices);pages.forEach(p=>out.addPage(p));downloadBlob(new Blob([await out.save()],{type:"application/pdf"}),"warsh-pages.pdf");setResult(`Extracted ${indices.length} page(s).`);return}
 if(action==="pdftoimg"){if(!window.pdfjsLib)throw Error("PDF renderer did not load. Check your internet connection.");pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";const doc=await pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise;for(let n=1;n<=doc.numPages;n++){const page=await doc.getPage(n),vp=page.getViewport({scale:1.5}),c=document.createElement("canvas");c.width=vp.width;c.height=vp.height;await page.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;const blob=await canvasBlob(c);downloadBlob(blob,`warsh-page-${n}.png`)}setResult(`Rendered ${doc.numPages} page(s). Your browser may ask permission for multiple downloads.`);return}
 }catch(e){setResult("Could not complete: "+(e.message||"Unexpected error"));}}
grid.addEventListener("click",e=>{const c=e.target.closest(".tool-card");if(c)openTool(c.dataset.id)});
grid.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){const c=e.target.closest(".tool-card");if(c){e.preventDefault();openTool(c.dataset.id)}}});
$("#categoryTabs").addEventListener("click",e=>{const b=e.target.closest(".category-tab");if(!b)return;$(".category-tab.active").classList.remove("active");b.classList.add("active");renderTools()});
$("#searchInput").addEventListener("input",renderTools);
$("#closeModal").onclick=closeTool;modal.addEventListener("click",e=>{if(e.target.dataset.close)closeTool()});
$("#toolWorkspace").addEventListener("click",e=>{const b=e.target.closest("[data-action]");if(b)runAction(b.dataset.action)});
$("#resetTool").onclick=()=>{if(activeTool)openTool(activeTool.id)};
$("#themeToggle").onclick=()=>document.body.classList.toggle("light");
$("#menuToggle").onclick=()=>$(".nav-links").classList.toggle("open");
$("#year").textContent=new Date().getFullYear();
$("#quality")?.addEventListener("input",e=>$("#qualityVal").textContent=e.target.value+"%");
renderTools();

// Deep-link support: SEO tool pages send visitors directly to the matching tool.
const requestedTool = new URLSearchParams(location.search).get("tool");
if (requestedTool && tools.some(t => t.id === requestedTool)) {
  const target = tools.find(t => t.id === requestedTool);
  const tab = document.querySelector(`.category-tab[data-category="${target.cat}"]`);
  if (tab) {
    document.querySelector(".category-tab.active")?.classList.remove("active");
    tab.classList.add("active");
    renderTools();
  }
  setTimeout(() => openTool(requestedTool), 180);
}
