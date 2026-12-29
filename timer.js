/* One shared count-up timer. Date-based, not tick-based. */
(function(root){
 const HOUR=3600000;
 const isRunning=t=>t.startedAt!==null;
 function elapsed(t,now){return Math.max(0,t.elapsed+(isRunning(t)?Math.max(0,now-t.startedAt):0))}
 function start(t,now){return isRunning(t)?t:{elapsed:t.elapsed,startedAt:now}}
 function stop(t,now){return {elapsed:elapsed(t,now),startedAt:null}}
 function reset(){return {elapsed:0,startedAt:null}}
 function stage(ms){return ms>=6*HOUR?2:ms>=3*HOUR?1:0}
 function format(ms){const seconds=Math.floor(Math.max(0,ms)/1000);return [Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':')}
 function valid(t){return t&&Number.isFinite(t.elapsed)&&t.elapsed>=0&&(t.startedAt===null||Number.isFinite(t.startedAt))}
 const api={HOUR,isRunning,elapsed,start,stop,reset,stage,format,valid};if(typeof module==='object')module.exports=api;else root.StudyTimer=api;
})(globalThis);
