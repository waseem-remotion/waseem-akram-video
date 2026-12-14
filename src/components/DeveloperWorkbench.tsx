import {brand} from '../theme';
import React from 'react';
import {Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {BODY_FONT} from '../fonts';

const lines = [
  [brand.softMint,'import ', brand.mint,'{ motion } ', brand.softMint,'from ', brand.emerald,'"motion/react";'],
  [brand.softMint,'import ', brand.mint,'{ ProjectGrid } ', brand.softMint,'from ', brand.emerald,'"./projects";'],
  [brand.softMint,''],
  [brand.softMint,'export default ', brand.mint,'function ', brand.softMint,'Home', brand.mint,'() {'],
  [brand.softMint,'  return ', brand.mint,'('],
  [brand.mint,'    <', brand.mint,'main ', brand.softMint,'className', brand.mint,'=', brand.emerald,'"portfolio"', brand.mint,'>'],
  [brand.mint,'      <', brand.mint,'motion.section'],
  [brand.softMint,'        initial', brand.mint,'={{ opacity: 0, y: 24 }}'],
  [brand.softMint,'        animate', brand.mint,'={{ opacity: 1, y: 0 }}'],
  [brand.mint,'      >'],
  [brand.mint,'        <', brand.mint,'h1', brand.mint,'>Build something great.</', brand.mint,'h1', brand.mint,'>'],
  [brand.mint,'        <', brand.mint,'ProjectGrid ', brand.softMint,'projects', brand.mint,'={work} />'],
  [brand.mint,'      </', brand.mint,'motion.section', brand.mint,'>'],
  [brand.mint,'    </', brand.mint,'main', brand.mint,'>'],
  [brand.mint,'  );'],
  [brand.mint,'}'],
];

export const CodePanel: React.FC<{typing?:boolean}> = ({typing=false}) => {
  const frame=useCurrentFrame();
  const visible=typing?Math.floor(interpolate(frame,[0,42],[6,lines.length],{extrapolateRight:'clamp'})):lines.length;
  return <div style={{height:'100%',background:brand.deepGreen,border:`1px solid ${brand.forest}`,borderRadius:16,overflow:'hidden',fontFamily:'Consolas, monospace'}}>
    <div style={{height:62,display:'flex',alignItems:'center',gap:30,padding:'0 25px',borderBottom:`1px solid ${brand.forest}`,fontSize:21,color:brand.softMint}}><span style={{color:brand.mint}}>page.tsx</span><span>globals.css</span><span style={{marginLeft:'auto',fontSize:17,color:brand.mint}}>TSX</span></div>
    <div style={{padding:'24px 18px',fontSize:22,lineHeight:'36px',whiteSpace:'pre'}}>
      {lines.slice(0,visible).map((tokens,index)=><div key={index}><span style={{display:'inline-block',width:45,textAlign:'right',paddingRight:25,color:brand.emerald}}>{index+1}</span>{tokens.filter((_,i)=>i%2===0).map((color,i)=><span key={i} style={{color}}>{tokens[i*2+1]}</span>)}{typing&&index===visible-1&&<span style={{color:brand.mint,opacity:frame%16<8?1:.2}}>▌</span>}</div>)}
    </div>
    <div style={{height:36,position:'absolute',bottom:0,left:0,right:0,background:brand.forest,fontSize:16,color:brand.softMint,padding:'7px 20px',boxSizing:'border-box'}}>main*　　 TypeScript React　　　 UTF-8</div>
  </div>;
};

export const DeveloperWorkbench: React.FC<{closeUp?:boolean}> = ({closeUp=false}) => {
  const frame=useCurrentFrame();
  return <div style={{position:'absolute',inset:0,overflow:'hidden',perspective:1600,fontFamily:BODY_FONT}}>
    <div style={{position:'absolute',top:closeUp?100:300,left:-170,width:1450,transform:`rotateY(${Math.sin(frame/55)*9-12}deg) rotateZ(-7deg) scale(${closeUp?1.12:.95}) translateX(${-frame*.7}px)`,transformOrigin:'50% 40%',opacity:.83}}>
      <div style={{display:'flex',gap:25,height:730}}>
        <div style={{position:'relative',width:940}}><CodePanel/></div>
        <div style={{width:470,background:brand.deepGreen,border:`1px solid ${brand.forest}`,borderRadius:15,overflow:'hidden'}}>
          <div style={{height:46,padding:'12px 18px',boxSizing:'border-box',fontSize:18,color:brand.softMint}}>localhost:3000</div>
          <Img src={staticFile('projects/veyra-poster.jpg')} style={{width:'100%',height:680,objectFit:'cover',objectPosition:'top'}}/>
        </div>
      </div>
      <div style={{marginTop:22,padding:'22px 35px',background:brand.deepGreen,border:`1px solid ${brand.forest}`,borderRadius:12,fontFamily:'Consolas, monospace',fontSize:22,lineHeight:'36px',color:brand.softMint}}><span style={{color:brand.mint}}>➜</span> portfolio <span style={{color:brand.mint}}>npm run dev</span><br/><span style={{color:brand.mint}}>✓</span> Ready — localhost:3000<br/><span style={{color:brand.softMint}}>GET / 200</span></div>
      <div style={{height:190,marginTop:45,opacity:.2,background:`repeating-linear-gradient(0deg,transparent 0 35px,${brand.emerald} 36px 42px),repeating-linear-gradient(90deg,${brand.deepGreen} 0 70px,${brand.forest} 74px 79px)`,transform:'perspective(600px) rotateX(65deg)',transformOrigin:'top'}}/>
    </div>
    <div style={{position:'absolute',inset:0,background:`linear-gradient(0deg,${brand.pine} 2%,transparent 35%,${brand.pine}66 100%),radial-gradient(ellipse at 50% 35%,transparent 10%,${brand.pine}aa 85%)`}}/>
  </div>;
};
