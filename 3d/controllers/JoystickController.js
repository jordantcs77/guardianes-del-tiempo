export class JoystickController {
 static vector(clientX,clientY,rect){const x=clientX-rect.left-rect.width/2,y=clientY-rect.top-rect.height/2,limit=Math.max(1,(Math.min(rect.width,rect.height)-42)/2),d=Math.max(1,Math.hypot(x,y)/limit);return {axes:[x/d/limit,y/d/limit],offset:[x/d,y/d]};}
}
