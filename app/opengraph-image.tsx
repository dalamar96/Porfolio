import { ImageResponse } from "next/og";

export const alt = "Chad Naujoks — Lead Software Engineer and Applied AI";
export const size = {width:1200,height:630};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{width:"100%",height:"100%",backgroundColor:"#080a1c",display:"flex",flexDirection:"column",padding:"58px 64px",color:"#f5f7ff",fontFamily:"sans-serif",position:"relative",overflow:"hidden"}}>
      <div style={{display:"flex",alignItems:"center",gap:18,fontSize:26,color:"#a5f3fc"}}><div style={{display:"flex",width:55,height:55,border:"2px solid #67e8f9",borderRadius:13,alignItems:"center",justifyContent:"center",fontWeight:700}}>CN</div><span>ENGINEERING · APPLIED AI</span></div>
      <div style={{display:"flex",flexDirection:"column",marginTop:78,fontSize:82,fontWeight:700,letterSpacing:-3,lineHeight:1.05}}><span>Chad Naujoks</span><span style={{color:"#c4b5fd",fontSize:50,letterSpacing:-1.5,marginTop:15}}>Building intelligent systems.</span></div>
      <div style={{display:"flex",marginTop:38,fontSize:27,color:"#c4d1eb",maxWidth:820}}>AI architecture · Retrieval &amp; memory · Software engineering · Intelligent automation</div>
      <div style={{display:"flex",position:"absolute",left:64,bottom:55,borderTop:"1px solid #344168",paddingTop:24,width:1072,justifyContent:"space-between",fontSize:23,color:"#67e8f9"}}><span>chadnaujoks.com</span><span style={{color:"#c4b5fd"}}>Case studies &amp; engineering journal →</span></div>
      <div style={{display:"flex",position:"absolute",right:45,top:35,width:220,height:220,border:"2px solid #273458",borderRadius:110,alignItems:"center",justifyContent:"center"}}><div style={{display:"flex",width:154,height:154,border:"2px solid #3b82f6",borderRadius:80,alignItems:"center",justifyContent:"center"}}><div style={{display:"flex",width:84,height:84,border:"3px solid #a78bfa",borderRadius:22,transform:"rotate(45deg)",backgroundColor:"#221548"}} /></div></div>
    </div>,size
  );
}
