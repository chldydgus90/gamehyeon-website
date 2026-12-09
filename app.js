import { db, configured } from "./firebase-config.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const defaults={name:"GAMEHYEON",tagline:"게임과 일상을 연결하는 공간",description:"안녕하세요! GAMEHYEON입니다.\n다양한 게임과 즐거운 순간을 함께 나눠요.",links:[]};
const $=id=>document.getElementById(id);
function render(data){
  $("channelName").textContent=data.name||defaults.name;
  $("avatar").textContent=(data.name||"G").trim().charAt(0).toUpperCase();
  $("tagline").textContent=data.tagline||"";
  $("description").textContent=data.description||"";
  const wrap=$("links"); wrap.replaceChildren();
  if(!data.links?.length){const empty=document.createElement("div");empty.className="empty-state";empty.textContent="아직 등록된 링크가 없습니다.";wrap.append(empty);return;}
  data.links.forEach(item=>{
    if(!item.url || !/^https?:\/\//i.test(item.url)) return;
    const a=document.createElement("a");a.className="link-card";a.href=item.url;a.target="_blank";a.rel="noopener noreferrer";
    const title=document.createElement("strong");title.textContent=item.title||"바로가기";
    const hint=document.createElement("span");hint.textContent="방문하기 ↗";a.append(title,hint);wrap.append(a);
  });
}
$("year").textContent=new Date().getFullYear();
if(!configured){render(defaults);$("description").textContent="Firebase 설정을 완료하면 관리자 페이지에서 등록한 소개글과 링크가 표시됩니다."; }
else { try {const snap=await getDoc(doc(db,"site","public"));render(snap.exists()?{...defaults,...snap.data()}:defaults);}catch(e){render(defaults);console.error(e);} }