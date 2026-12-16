// DEMO ONLY: flags and progression are client-side and visible in browser source.
// Do not use this design as the final event scoring/security backend.
const layers = [
 {title:"The Surface", label:"LAYER 01 / 03", points:100,
  desc:"A message has been left where ordinary visitors rarely look. Inspect this page's source code and find the flag hidden in an HTML comment.",
  brief:"Open the page source (Ctrl + U), search for the word “evidence”, and inspect the nearby comment.",
  flag:"IEEE{SOURCE_SCOUT}"},
 {title:"The Hidden Path", label:"LAYER 02 / 03", points:150,
  desc:"The first clue points to a site instruction file. Inspect the supplied robots.txt and follow the path it reveals.",
  brief:"Open the “Site rules” evidence file. It points you to evidence/field-note.txt. Read that file and identify the flag.",
  flag:"IEEE{FOLLOW_THE_PATH}"},
 {title:"The Core", label:"LAYER 03 / 03", points:200,
  desc:"The final evidence is encoded. Decode the Base64 string in the field note to reveal the last flag.",
  brief:"In the field note, decode this Base64 text: SUVFRX tDT1JFX0RFVEVDVElWRX0= (remove the space after SUVFRX before decoding).",
  flag:"IEEE{CORE_DETECTIVE}"}
];
let cleared = Number(localStorage.getItem("cq_cleared") || 0);
const $ = id => document.getElementById(id);
function render(){
 const done=Math.min(cleared,layers.length);
 $("progressText").textContent=`${done} / 3 layers cleared`;
 $("progressBar").style.width=(done/3*100)+"%";
 [...$("layerTabs").children].forEach((el,i)=>{el.className=i<done?"done":i===done&&done<3?"active":""});
 if(done===3){
   $("challengePanel").innerHTML=`<div class="panel-top"><span class="status-dot"></span>MISSION COMPLETE<span class="points">450 PTS</span></div><h2>The Core Has Been Reached.</h2><p>You cleared all three layers in this browser demo. This is the end-to-end progression we can expand for the IEEE event.</p><div class="cluebox"><div class="cluehead">QUEST COMPLETE</div><p>Team: ${escapeHtml(localStorage.getItem("cq_team")||"Demo Team")}<br>Layers cleared: 3 / 3<br>Demo score: 450 points</p></div><button onclick="resetDemo()">Run the demo again</button>`;
   return;
 }
 const x=layers[done];
 $("layerLabel").textContent=x.label;$("challengeTitle").textContent=x.title;
 $("challengeDesc").textContent=x.desc;$("challengeBrief").textContent=x.brief;
 $("flagInput").value="";$("feedback").textContent="";
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("submitFlag").addEventListener("click",()=>{
 if(cleared>=3)return;
 const answer=$("flagInput").value.trim().toUpperCase();
 if(answer===layers[cleared].flag){
  cleared++;localStorage.setItem("cq_cleared",cleared);
  $("feedback").textContent="Correct flag. Next layer unlocked!";
  render();
 } else {$("feedback").textContent="Not quite. Re-check the evidence and try again."; $("feedback").className="error";}
});
$("flagInput").addEventListener("keydown",e=>{if(e.key==="Enter")$("submitFlag").click()});
$("saveTeam").addEventListener("click",()=>{
 const name=$("team").value.trim();
 if(!name){$("teamStatus").textContent="Enter a team name first.";return;}
 localStorage.setItem("cq_team",name);$("teamStatus").textContent="Team set: "+name;
});
$("team").value=localStorage.getItem("cq_team")||"";
if($("team").value)$("teamStatus").textContent="Team set: "+$("team").value;
$("reset").addEventListener("click",resetDemo);
function resetDemo(){localStorage.removeItem("cq_cleared");cleared=0;render();}
render();
