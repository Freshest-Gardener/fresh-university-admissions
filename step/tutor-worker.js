let model;
async function setup(){
 const {KokoroTTS,env}=await import('https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js');
 env.wasmPaths='https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/';
 return KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{dtype:'q8',device:'wasm'});
}
self.onmessage=async({data:{key,text}})=>{
 try{
 const tts=await(model??=setup());
 const result=await tts.generate(text,{voice:'bm_george',speed:0.98});
 const samples=result.audio.slice();
 postMessage({key,samples,rate:result.sampling_rate},[samples.buffer]);
 }catch(e){postMessage({key,error:String(e)})}
};
