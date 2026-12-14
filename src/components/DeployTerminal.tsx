import React from 'react';
import {interpolate} from 'remotion';
import {brand} from '../theme';

export const DeployTerminal: React.FC<{frame:number}> = ({frame}) => {
  const command='npm run build';
  const ready='Ready to deploy';
  const commandChars=Math.floor(interpolate(frame,[0,8],[0,command.length],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}));
  const readyChars=Math.floor(interpolate(frame,[10,21],[0,ready.length],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}));
  const highlight=interpolate(frame,[13,24],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const appear=(start:number)=>interpolate(frame,[start,start+4],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <div style={{padding:'32px 38px',fontFamily:'Consolas, monospace',fontSize:30,lineHeight:'57px',color:brand.softMint}}>
    <div><span style={{color:brand.mint}}>➜</span> {command.slice(0,commandChars)}{frame<9&&<span style={{color:brand.mint}}>▌</span>}</div>
    <div style={{opacity:appear(7),transform:`translateY(${(1-appear(7))*9}px)`}}>✓ Compiled successfully</div>
    <div style={{opacity:appear(10),transform:`translateY(${(1-appear(10))*9}px)`}}>✓ Static assets generated</div>
    <div style={{position:'relative',marginTop:12,padding:'5px 18px',borderRadius:10,overflow:'hidden',color:brand.mint,fontWeight:700,opacity:appear(10),boxShadow:`0 0 ${highlight*24}px ${brand.emerald}44`}}>
      <div style={{position:'absolute',inset:0,background:`${brand.emerald}66`,border:`1px solid ${brand.emerald}`,borderRadius:10,transform:`scaleX(${highlight})`,transformOrigin:'left',boxSizing:'border-box'}}/>
      <span style={{position:'relative',display:'inline-block',marginRight:14,transform:`scale(${interpolate(frame,[10,15,19],[.3,1.2,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})})`}}>✓</span>
      <span style={{position:'relative'}}>{ready.slice(0,readyChars)}<span style={{opacity:frame%10<5?1:0,fontWeight:400}}>▌</span></span>
    </div>
  </div>;
};
