import fs from "node:fs/promises";
import path from "node:path";
import {createHash} from "node:crypto";
import {KokoroTTS} from "kokoro-js";
import * as lame from "@breezystack/lamejs";
const {Mp3Encoder}=lame.Mp3Encoder?lame:lame.default;
if(typeof Mp3Encoder!=="function")throw Error("MP3 encoder missing");
const plan=JSON.parse(await fs.readFile("speech-catalog.json","utf8"));
const out="public",audioDir=path.join(out,"voice");
await fs.mkdir(audioDir,{recursive:true});
await fs.copyFile("index.html",path.join(out,"index.html"));
await fs.copyFile("voice-worker.js",path.join(out,"voice-worker.js"));
console.log("Loading open-source Kokoro model on build machine; visitors will not download it.");
const model=await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX",{dtype:"q8",device:"cpu"});
function spoken(s){return s.replace(/\|/g,", ").replace(/https?:\/\/\S+/g,"link in the documentation").replace(/[*#_~]+/g," ").replace(/×/g," times ").replace(/−/g," minus ").replace(/²/g," squared ").replace(/³/g," cubed ").replace(/→/g,", then ").replace(/≤/g," at most ").replace(/≥/g," at least ").replace(/\s+/g," ").trim()}
function segments(text){const result=[];let current="";for(const word of spoken(text).split(/\s+/)){if(current&&current.length+word.length>210){result.push(current);current=""}current+=(current?" ":"")+word;if(current.length>90&&/[.!?]$/.test(word)){result.push(current);current=""}}if(current)result.push(current);return result}
const manifest=Object.create(null);
for(let i=0;i<plan.clips.length;i++){const text=plan.clips[i];const id=createHash("sha256").update("kokoro-heart-v1:"+text).digest("hex").slice(0,24);const file="voice/"+id+".mp3";
let chunks=[],duration=0;const enc=new Mp3Encoder(1,24000,64);
for(const part of segments(text)){const result=await model.generate(part,{voice:plan.voice,speed:1.0});const samples=result.audio;if(result.sampling_rate!==24000||!samples?.length)throw Error("Empty or unexpected audio for clip "+i);duration+=samples.length/24000;const pcm=new Int16Array(samples.length);for(let k=0;k<samples.length;k++){let x=Math.max(-1,Math.min(1,samples[k]));pcm[k]=x<0?Math.round(x*32768):Math.round(x*32767)}for(let k=0;k<pcm.length;k+=1152){const b=enc.encodeBuffer(pcm.subarray(k,k+1152));if(b.length)chunks.push(Buffer.from(b))}}
const tail=enc.flush();if(tail.length)chunks.push(Buffer.from(tail));const mp3=Buffer.concat(chunks);if(mp3.length<1024||duration<.25)throw Error("Incomplete clip "+i);await fs.writeFile(path.join(out,file),mp3);manifest[text]=file;
if(i===0||i%10===9||i===plan.clips.length-1)console.log("Rendered "+(i+1)+"/"+plan.clips.length+" female audio clips");
}
if(Object.keys(manifest).length!==plan.clips.length)throw Error("Incomplete audio catalog");
await fs.writeFile(path.join(out,"audio-index.json"),JSON.stringify({version:1,voice:"Kokoro Heart",greeting:plan.greeting,clips:manifest}));
console.log("NEXA_AUDIO_READY "+Object.keys(manifest).length+" clips; no runtime speech API or model download for indexed answers.");
