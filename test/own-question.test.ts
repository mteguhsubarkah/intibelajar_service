import test from 'node:test';import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';import {sql} from 'kysely';
import {matchOwnQuestion,ownQuestionService,sameQuestionKey,solveOwn} from '../src/assessment/own-question.js';
import {ownCatalog,type OwnCore} from '../src/catalog/own-catalog.js';
import {readConfig} from '../src/config.js';import {connect} from '../src/db.js';import {migrate} from '../src/migrate.js';
import {publish} from '../src/catalog/publisher.js';import {reviewedFixture} from './fixtures/catalog.js';
import {validateRequest,validateResponse} from '../src/platform/contract.js';
const guide={apiKey:'test-secret',model:'deepseek-flash',visionModel:'deepseek-v4-flash-vision-exp'};
const core:OwnCore={id:'id',code:'SPECIAL',title:'Sudut Istimewa',description:'Nilai sudut istimewa',mapId:'tri-f',topicId:'trigonometri',subject:'matematika'};
const envelope=(v:unknown)=>Response.json({choices:[{message:{content:JSON.stringify(v)}}]});
test('own mapping is AI selection constrained to catalog, not keyword expansion or learner mastery',async()=>{
 const picked=await matchOwnQuestion(guide,'tentukan cos30',[core],async(_url,options)=>{
  const p=JSON.parse(String(options?.body));assert.equal(p.response_format.type,'json_object');assert.equal(p.model,guide.model);
  assert.equal(p.temperature,0,'pemetaan inti memakai temperature 0 supaya soal yang sama tidak berganti inti (QA TC-TANYA-027)');
  const data=JSON.parse(p.messages[1].content);assert.deepEqual(data.catalog,[{mapId:'tri-f',title:core.title,description:core.description,subject:'matematika',topic:'trigonometri'}]);assert.equal(data.question,'tentukan cos30');
  return envelope({cores:[{id:'tri-f',relation:'Nilai cos 30 derajat menggunakan nilai sudut istimewa.'}]});
 });assert.deepEqual(picked.outline,[{core,relation:'Nilai cos 30 derajat menggunakan nilai sudut istimewa.'}]);assert.deepEqual(picked.scope,{status:'IN_CATALOG',subject:null,message:''});
 for(const ids of [['foreign'],['tri-f','tri-f']])await assert.rejects(matchOwnQuestion(guide,'q',[core],async()=>envelope({cores:ids.map(id=>({id,relation:'Peran inti pada soal.'}))})),(e:any)=>e.status===503);
 await assert.rejects(matchOwnQuestion(guide,'q',[core],async()=>new Response('',{status:500})),(e:any)=>e.status===503);
 await assert.rejects(matchOwnQuestion(undefined,'q',[core]),(e:any)=>e.status===503);
});
test('questions outside the catalog or the supported subjects are refused with a reason, never with invented cores',async()=>{
 const ask=(v:unknown)=>matchOwnQuestion(guide,'q',[core],async()=>envelope(v));
 const fisika=await ask({scope:'OUT_OF_CATALOG',subject:'fisika',reason:'Ini soal gerak lurus.',cores:[]});
 assert.equal(fisika.scope.status,'OUT_OF_CATALOG');assert.match(fisika.scope.message,/Soal Fisika belum bisa dikerjakan karena intinya belum ada di katalog/);assert.match(fisika.scope.message,/gerak lurus/);
 // Fisika sudah punya inti di katalog: alasannya soal ini, bukan "baru Matematika".
 const gerak:OwnCore={...core,id:'g',mapId:'fis-e-gerak2d-glbb',subject:'fisika',topicId:'gerak-parabola'};
 const mapped=await matchOwnQuestion(guide,'q',[core,gerak],async()=>envelope({scope:'OUT_OF_CATALOG',subject:'fisika',reason:'',cores:[]}));
 assert.match(mapped.scope.message,/^Soal Fisika ini belum bisa dikerjakan karena inti yang dipakainya belum ada di katalog kami\.$/);assert.doesNotMatch(mapped.scope.message,/baru Matematika/);
 const sejarah=await ask({scope:'UNSUPPORTED_SUBJECT',subject:'lainnya',reason:'Ini soal sejarah.',cores:[]});
 assert.equal(sejarah.scope.status,'UNSUPPORTED_SUBJECT');assert.equal(sejarah.scope.subject,null);assert.match(sejarah.scope.message,/di luar pelajaran yang didukung IntiBelajar \(Matematika, Fisika, Kimia, Biologi, dan Bahasa Inggris\)/);
 const hai=await ask({scope:'NOT_A_QUESTION',subject:null,reason:'',cores:[]});
 assert.equal(hai.scope.status,'NOT_A_QUESTION');assert.match(hai.scope.message,/belum terlihat seperti soal/);
 assert.equal((await ask({scope:'IN_CATALOG',subject:'matematika',cores:[]})).scope.status,'OUT_OF_CATALOG','no cores is never in catalog');
 assert.equal((await ask({scope:'UNSUPPORTED_SUBJECT',subject:'lainnya',cores:[{id:'tri-f',relation:'Nilai sudut istimewa dipakai.'}]})).scope.status,'IN_CATALOG','matched cores win');
 assert.equal((await ask({scope:'OUT_OF_CATALOG',subject:'matematika',reason:'pakai \\frac{1}{2}',cores:[]})).scope.message.includes('frac'),false,'LaTeX reasons are dropped');
});
test('own question has a dedicated validated contract, not a catalog questionId',()=>{
 validateRequest('/v1/own/diagnosis','POST',{body:{questionText:'cos30',rawText:'√3/2',sessionId:'a',hintOpened:false},query:{},headers:{}} as any);
 assert.throws(()=>validateRequest('/v1/own/diagnosis','POST',{body:{questionId:'own:fake'},query:{},headers:{}} as any),(e:any)=>e.status===400);
});
test('typed question diagnoses through AI without catalog alias lookup, fake XP, mastery or answer-key egress',async()=>{
 const config=readConfig(JSON.parse(readFileSync('.local/test-env.json','utf8')));assert.match(new URL(config.databaseUrl).pathname,/_test$/);
 const db=connect(config.databaseUrl);await migrate(db);
 try{
  const manifest=reviewedFixture();manifest.release.version=Number((await sql<{v:number}>`select coalesce(max(version),0)+1 as v from curriculum_release`.execute(db)).rows[0]!.v);await publish(db,manifest);
  const catalog=await ownCatalog(db);assert.ok(catalog.cores.some(c=>c.mapId==='tri-f'));
  const counts=async()=>Promise.all(['question','learning_session','concept_evidence'].map(async table=>Number((await sql<{n:string}>`select count(*) n from ${sql.table(table)}`.execute(db)).rows[0]!.n)));
  const before=await counts();let calls=0,solves=0;
  const service=ownQuestionService(db,guide,async(_url,options)=>{
   calls++;const body=JSON.parse(String(options?.body));const data=JSON.parse(body.messages[1].content);
   assert.ok(!JSON.stringify(data).includes('rubric'));assert.ok(!JSON.stringify(data).includes('acceptedForms'));assert.ok(!JSON.stringify(data).includes('test-secret'));
   if(data.catalog)return envelope({cores:[{id:'tri-f',relation:'Nilai cos 30 derajat menggunakan nilai sudut istimewa.'}]});
   // penyelesaian pembanding hasil akhir (TC-TANYA-031): dipanggil sekali per soal sebelum penilai
   if(data.soal){solves++;return envelope({langkah:[{teks:'cos 30° = √3/2',inti:'tri-f'}],jawabanAkhir:'√3/2',nilaiAkhir:0.866});}
   // teks jawaban dikirim dengan spasi di sekitar operator disamakan (TC-PANDU-049)
   assert.equal(data.question.prompt,'Tentukan nilai cos30');assert.equal(data.response.text.replace(/\s+/g,''),'√3/2');
   return envelope({correct:true,items:data.concepts.map((c:any)=>({code:c.code,state:'ok',reason:'Nilai sudut istimewa sudah tepat.',quote:'√3/2'}))});
  });
  const [hint1,hint2]=await Promise.all([service.hints('Tentukan nilai cos30','learner-a'),service.hints('Tentukan nilai cos30','learner-a')]);
  assert.deepEqual(hint1,hint2);assert.equal(calls,1);assert.equal(hint1.items[0]?.title,catalog.cores.find(c=>c.mapId==='tri-f')?.title);
  assert.match(hint1.items[0]!.relation,/cos 30/);validateResponse('/v1/own/hints','POST',200,hint1);assert.equal(hint1.scope.status,'IN_CATALOG');
  assert.deepEqual((await service.map('Tentukan nilai cos30','learner-a')).cores,['tri-f']);assert.equal(calls,1);
  // QA TC-TANYA-027: salinan foto (baris baru, spasi, huruf besar, titik akhir) memakai pemetaan yang sama dengan ketikan
  assert.deepEqual((await service.map('TENTUKAN  nilai\ncos30 .','learner-a')).cores,['tri-f']);assert.equal(calls,1,'teks foto yang sama tidak memanggil AI lagi');
  const result:any=await service.diagnose({questionText:'Tentukan nilai cos30',rawText:'√3/2',sessionId:'own-typed',hintOpened:false},'learner-a');
  assert.equal(result.status,'completed');assert.equal(result.assessment.tone,'kuat');assert.deepEqual(result.items.map((i:any)=>i.id),['tri-f']);assert.equal(result.claimToken,undefined);assert.equal(solves,1,'penyelesaian pembanding sekali');assert.equal(calls-solves,2);
  validateResponse('/v1/own/diagnosis','POST',200,result);assert.deepEqual(await counts(),before);
  await service.hints('Tentukan nilai cos30','learner-b');assert.equal(calls-solves,3,'another learner has a separate cache');
  const next=reviewedFixture();next.release.version=manifest.release.version+1;await publish(db,next);
  const changed=await service.hints('Tentukan nilai cos30','learner-a');assert.notEqual(changed.catalogReleaseId,hint1.catalogReleaseId);assert.equal(calls-solves,4,'new release invalidates cached mapping');
  const outside=ownQuestionService(db,guide,async()=>envelope({scope:'UNSUPPORTED_SUBJECT',subject:'lainnya',reason:'',cores:[]}));const unknown:any=await outside.diagnose({questionText:'Pertanyaan di luar katalog',rawText:'Jawabanku',sessionId:'out',hintOpened:false});
  assert.equal(unknown.status,'insufficient_evidence');assert.match(unknown.clarification,/di luar pelajaran yang didukung/);
  const refused=await outside.hints('Siapa presiden pertama Indonesia?','learner-a');assert.equal(refused.scope.status,'UNSUPPORTED_SUBJECT');assert.deepEqual(refused.items,[]);validateResponse('/v1/own/hints','POST',200,refused);
 }finally{await db.destroy();}
});
test('own question: the AI solves it first, the mini question comes from the correct step of this core without the final answer, and corrections reach the grader',async()=>{
 const config=readConfig(JSON.parse(readFileSync('.local/test-env.json','utf8')));assert.match(new URL(config.databaseUrl).pathname,/_test$/);
 const db=connect(config.databaseUrl);await migrate(db);
 try{
  const manifest=reviewedFixture();manifest.release.version=Number((await sql<{v:number}>`select coalesce(max(version),0)+1 as v from curriculum_release`.execute(db)).rows[0]!.v);await publish(db,manifest);
  const seen:any[]=[];
  const service=ownQuestionService(db,guide,async(_url,options)=>{
   const body=JSON.parse(String(options?.body));const system=String(body.messages[0].content);const data=JSON.parse(body.messages[1].content);
   if(data.catalog)return envelope({scope:'IN_CATALOG',subject:'matematika',reason:'',cores:[{id:'tri-f',relation:'Nilai cos 30 derajat memakai sudut istimewa.'}]});
   if(system.includes('Selesaikan soal siswa')){seen.push(['solve',data]);return envelope({langkah:[{teks:'cos 30° = √3/2',inti:'tri-f'}],jawabanAkhir:'√3/2'});}
   if(system.includes('Buat SATU soal kecil')){seen.push(['ask',data]);return envelope({pertanyaan:'Berapa nilai cos 30°?',petunjuk:'Ingat segitiga 30°.',kunci:'√3/2'});}
   if(system.includes('penilai jawaban pertanyaan mini')){seen.push(['grade',data]);return envelope({yangBenar:'√3/2',benar:true,tanggapan:'Betul.',karena:'kamu tahu nilai cos 30°'});}
   seen.push(['evaluate',data]);
   return envelope({correct:false,items:data.concepts.map((c:any)=>({code:c.code,state:'gap',reason:'Nilainya belum tepat.',quote:'1/2'}))});
  });
  const asked=await service.miniCheck({questionText:'Tentukan nilai cos30',coreId:'tri-f'},'learner-a');
  assert.deepEqual(asked,{question:'Berapa nilai cos 30°?',hint:'Ingat segitiga 30°.'},'the key stays on the server');
  const ask=seen.find(x=>x[0]==='ask')[1];
  assert.deepEqual(ask.langkahBenarInti,['cos 30°'],'the final answer is cut from the step');assert.equal(ask.jawabanSiswa,undefined);
  const wrong:any=await service.miniCheck({questionText:'Tentukan nilai cos30',coreId:'tri-f',reply:'1/2'},'learner-a');
  assert.equal(wrong.correct,false,'decided by the value, not the model');
  const right:any=await service.miniCheck({questionText:'Tentukan nilai cos30',coreId:'tri-f',reply:'√3/2'},'learner-a');
  assert.equal(right.correct,true);validateResponse('/v1/own/mini-check','POST',200,right);
  assert.equal(seen.filter(x=>x[0]==='solve').length,1,'the solution is solved once per question');
  validateRequest('/v1/own/mini-check','POST',{body:{questionText:'Tentukan nilai cos30',coreId:'tri-f',round:1,reply:'√3/2'},query:{},headers:{}} as any);
  await service.diagnose({questionText:'Tentukan nilai cos30',rawText:'1/2',sessionId:'own-fix',hintOpened:false,correction:2,previousAnswer:'cos 30 = 1'},'learner-a');
  assert.deepEqual(seen.filter(x=>x[0]==='evaluate').at(-1)[1].koreksi,{ke:2,jawabanSebelumnya:'cos 30 = 1'});
  validateRequest('/v1/own/diagnosis','POST',{body:{questionText:'q',rawText:'a',sessionId:'s',hintOpened:false,correction:1,previousAnswer:'b'},query:{},headers:{}} as any);
 }finally{await db.destroy();}
});

test('QA TC-TANYA-027: soal foto dan ketik yang sama punya kunci pemetaan yang sama, soal berbeda tidak',()=>{
 const typed='Sebuah tiang bendera setinggi 10 m. Dari titik A di tanah, puncak tiang terlihat dengan sudut elevasi 30°. Tentukan jarak A ke kaki tiang.';
 const photo='Sebuah tiang bendera setinggi 10 m.\nDari titik A di tanah, puncak tiang terlihat dengan sudut elevasi 30 °.\nTentukan jarak A ke kaki tiang.';
 assert.equal(sameQuestionKey(photo),sameQuestionKey(typed));
 assert.equal(sameQuestionKey('Tentukan nilai cos30'),sameQuestionKey('tentukan  nilai cos30.'));
 assert.notEqual(sameQuestionKey(typed),sameQuestionKey(typed.replace('30°','60°')));
 assert.notEqual(sameQuestionKey('Tentukan nilai cos30'),sameQuestionKey('Tentukan nilai cos 30'),'beda isi tetap beda kunci (spasi di dalam suku tidak ditebak)');
});

test('QA TC-TANYA-031: hasil akhir soal milik siswa yang sama dengan penyelesaian AI tidak disalahkan; yang beda tetap ikut penilai',async()=>{
 const {gradeTrial,ownFinalValues,solvedNumber}=await import('../src/assessment/trial.js');
 assert.deepEqual(ownFinalValues('tan 30 = 12/x\nx = 12√3 ≈ 20,8 m').map(v=>Math.round(v*10)/10),[20.8,20.8]);
 assert.equal(Math.round(solvedNumber('x = 12√3 m ≈ 20,78 m')!*100)/100,20.78);
 // jawaban akhir AI berupa kalimat, dengan tanda baca atau keterangan di ujung (uji ulang 3 Des): angkanya tetap terbaca
 for(const final of ['Jadi, jaraknya sekitar 20,8 meter.','Jarak titik ke kaki tiang adalah 12√3 meter (≈ 20,78 m).','Jarak = 20.78 m (dibulatkan)','jaraknya 12√3 m atau sekitar 20,8 m','x = 12√3 m ≈ 20,78 m.'])
  assert.ok(Math.abs(solvedNumber(final)!-20.78)<0.03,final);
 assert.deepEqual(ownFinalValues('x = 12/(1/√3)').map(v=>Math.round(v*100)/100),[20.78],'kurung berpasangan tidak dipotong');
 assert.deepEqual(ownFinalValues('sin 30 = 12/x\nx = 24'),[24]);
 assert.deepEqual(ownFinalValues('tan 30 = 12/x'),[],'belum ada hasil akhir');
 const item:any={revisionId:'r',optionOrder:null,solvedValue:20.78,concepts:[{code:'TAN',title:'tan',legacyMapId:'tri-d',route:'/'}],
  source:{revisionId:'r',itemType:'FREE_RESPONSE',familyCode:'OWN',contextTag:'PRIVATE',body:{schemaVersion:1,prompt:'tiang 12 m, elevasi 30°, jarak?',hints:[],answerFormat:'TEXT'},
   rubric:{schemaVersion:1,evaluator:'ai-assisted-v1',answer:{},acceptedForms:[],solutionPaths:[],misconceptionMap:[],finalAnswerEvidence:[]},concepts:[{id:'c',code:'TAN',role:'PRIMARY',assessable:true}]}};
 const wrong:any={evaluate:async()=>({verdict:'INCORRECT',reason:null,misconceptionCode:null,evidence:[{conceptCode:'TAN',classification:'MISCONCEPTION_EVIDENCED',rationale:'salah',refs:[],uncertaintyReasons:[]}]})};
 const ok:any=await gradeTrial(wrong,item,{responseType:'TEXT',text:'tan 30 = 12/x\nx = 12√3 ≈ 20,8 m'} as any);
 assert.equal(ok.verdict,'CORRECT');assert.equal(ok.evidence[0].classification,'UNDERSTANDING_DEMONSTRATED');
 const bad:any=await gradeTrial(wrong,item,{responseType:'TEXT',text:'sin 30 = 12/x\nx = 24'} as any);
 assert.equal(bad.verdict,'INCORRECT','angka beda: keputusan penilai AI tetap');
 const noKey:any=await gradeTrial(wrong,{...item,solvedValue:null},{responseType:'TEXT',text:'x = 12√3'} as any);
 assert.equal(noKey.verdict,'INCORRECT','tanpa angka penyelesaian: tidak ada yang dinaikkan');
});

test('QA TC-TANYA-031 uji ulang: penyelesai AI mengirim nilaiAkhir sebagai angka; dipakai bila teks jawabanAkhir tidak terbaca',async()=>{
 const {solvedNumber}=await import('../src/assessment/trial.js');
 let prompt='';
 const solved=await solveOwn(guide,'Tiang 12 m, elevasi 30°, jarak ke kaki tiang?',[{id:'tri-d',title:'Tangen'}],async(_url,options)=>{
  prompt=String(JSON.parse(String(options?.body)).messages[0].content);
  return envelope({langkah:[{teks:'tan 30° = 12/x',inti:'tri-d'}],jawabanAkhir:'dua belas akar tiga meter',nilaiAkhir:20.78});
 });
 assert.match(prompt,/nilaiAkhir/);
 assert.equal(solved.value,20.78);assert.equal(solvedNumber(solved.final),null,'teks jawaban akhir tidak terbaca');
 assert.equal(solvedNumber(solved.final)??solved.value,20.78,'cadangan angka dari AI');
 const noNumber=await solveOwn(guide,'q',[{id:'tri-d',title:'Tangen'}],async()=>envelope({langkah:[{teks:'a',inti:null}],jawabanAkhir:'segitiga siku-siku',nilaiAkhir:'20'}));
 assert.equal(noNumber.value,null,'bukan angka JSON: tidak dipakai');
});
