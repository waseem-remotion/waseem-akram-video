// All endpoints below are inclusive, as supplied by the user at 30fps.
export const introWords = [
  {from:0,to:14,text:'LADIES',size:260,highlight:true},
  {from:15,to:20,text:'&',size:235,highlight:true},
  {from:21,to:38,text:'GENTLEMEN',size:196,highlight:false},
  // Deliberate silence: no text at frames 39 through 55.
  {from:56,to:65,text:'YOU',size:250,highlight:true},
  {from:66,to:71,text:'ARE',size:250,highlight:false},
  {from:72,to:86,text:'NOT',size:270,highlight:true},
  {from:87,to:98,text:'READY',size:250,highlight:false},
  {from:99,to:104,text:'FOR',size:250,highlight:true},
  {from:105,to:110,text:'THIS',size:250,highlight:false},
] as const;

export const timing = {
  introEnd:111,
  searchStart:255,
  heroReveal:40,
  // Recorded mouse click: 2.25s into a 30fps clip, visible at clip frame 68.
  hireClick:40+68,
  developmentStart:364, // Next frame after the global click frame, 363.
  clickTransition:8,
  responsiveStart:43,
  responsiveEnd:112,
  outroStart:510,
} as const;
