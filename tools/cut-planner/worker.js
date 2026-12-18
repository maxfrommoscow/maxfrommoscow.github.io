'use strict';
importScripts('engine.js');
onmessage=({data})=>{
  try{postMessage({ok:true,value:CutPlan.compute(data)})}
  catch(e){postMessage({ok:false,key:e.key||'error',at:e.at})}
};
