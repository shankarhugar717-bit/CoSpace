
canvas=document.getElementById("main");
canvas.width=1100;
canvas.height=700;
canvas2=document.getElementById("preview");
canvas2.width=1100;
canvas2.height=700;
ctx=canvas.getContext("2d");
ctx2=canvas2.getContext("2d");
let selectedshape="";

btnrect=document.getElementById("rect-btn");
btncircle=document.getElementById("circle-btn");
btnline=document.getElementById("line-btn");
btnerase=document.getElementById("erase-btn");
btnheart=document.getElementById("heart-btn");
btnrange=document.getElementById("h-range");
btntri=document.getElementById("tri-btn");
btnselect=document.getElementById("select-btn");
btnsquare=document.getElementById("square-btn");
btnpencil=document.getElementById("pencil-btn");
btnclear=document.getElementById("clear-btn");

btnhexagon=document.getElementById("hexagon-btn");
btnpentagon=document.getElementById("pentagon-btn");
btnstar=document.getElementById("star-btn");
btnrightarrow=document.getElementById("arrow_forward-btn");
btnleftarrow=document.getElementById("arrow_back-btn");
btnuparrow=document.getElementById("arrow_upward-btn");
btndiamond=document.getElementById("diamond-btn");

let shapes=[];
let selectedobj=-1;

var undo=[];
var redo=[];
const max=30;

function savestate(){
    redo.splice(0);
    if(undo.length >= max) {
        undo.shift();
    }

    undo.push({
        ImageData: ctx.getImageData(0,0,canvas.width,canvas.height),
        shapes: JSON.parse(JSON.stringify(shapes))
    });
}

function drawExtraShape(context,shape){

    let left=Math.min(shape.x1,shape.x2);
    let right=Math.max(shape.x1,shape.x2);
    let top=Math.min(shape.y1,shape.y2);
    let bottom=Math.max(shape.y1,shape.y2);

    let cx=(left+right)/2;
    let cy=(top+bottom)/2;
    let rx=(right-left)/2;
    let ry=(bottom-top)/2;

    let points=[];
    let sides=0;

    if(shape.type=="hexagon"){
        sides=6;
    }
    else if(shape.type=="pentagon"){
        sides=5;
    }
    else if(shape.type=="diamond"){
        points=[
            [cx,top],
            [right,cy],
            [cx,bottom],
            [left,cy]
        ];
    }
    else if(shape.type=="star"){
        for(let i=0;i<10;i++){
            let angle=-Math.PI/2+i*Math.PI/5;
            let radius=i%2==0?1:0.4;

            points.push([
                cx+rx*radius*Math.cos(angle),
                cy+ry*radius*Math.sin(angle)
            ]);
        }
    }
    else if(shape.type=="arrow_forward"){
        points=[
            [left,cy-ry*0.25],
            [cx,cy-ry*0.25],
            [cx,top],
            [right,cy],
            [cx,bottom],
            [cx,cy+ry*0.25],
            [left,cy+ry*0.25]
        ];
    }
    else if(shape.type=="arrow_back"){
        points=[
            [right,cy-ry*0.25],
            [cx,cy-ry*0.25],
            [cx,top],
            [left,cy],
            [cx,bottom],
            [cx,cy+ry*0.25],
            [right,cy+ry*0.25]
        ];
    }
    else if(shape.type=="arrow_upward"){
        points=[
            [cx-rx*0.25,bottom],
            [cx-rx*0.25,cy],
            [left,cy],
            [cx,top],
            [right,cy],
            [cx+rx*0.25,cy],
            [cx+rx*0.25,bottom]
        ];
    }

    if(sides>0){
        for(let i=0;i<sides;i++){
            let angle=-Math.PI/2+i*(2*Math.PI/sides);

            points.push([
                cx+rx*Math.cos(angle),
                cy+ry*Math.sin(angle)
            ]);
        }
    }

    if(points.length>0){
        context.beginPath();
        context.moveTo(points[0][0],points[0][1]);

        for(let i=1;i<points.length;i++){
            context.lineTo(points[i][0],points[i][1]);
        }

        context.closePath();
        context.stroke();
    }
}

btnrange.addEventListener("input",function(){
    if(selectedobj!=-1){
        let shape=shapes[selectedobj];

        if(shape.type=="heart"){
            shape.size=Number(btnrange.value);
            redraw();
        }
        else if(shape.type=="rectangle"){
            let ratio=shape.height/shape.width;
            shape.width=Number(btnrange.value);
            shape.height=shape.width*ratio;
            redraw();
        }
        else if(shape.type=="circle"){
            shape.radius=btnrange.value;
            redraw();
        }
        else if(shape.type=="triangle"){
            ratio=Number(btnrange.value)/100;
            let width=shape.originalWidth;
            let height=shape.originalHeight;
            let newwidth=Math.abs(width)*ratio;
            let newheight=Math.abs(height)*ratio;
            shape.x2=shape.x1+(width<0?-newwidth:newwidth);
            shape.y2=shape.y1+(height<0?-newheight:newheight);
            redraw();
        }
        else if(shape.type=="square"){
            let ratio=btnrange.value/shape.side;
            shape.side=shape.side*ratio;
            redraw();
        }
    }
});

btnsquare.addEventListener("click",function(){
    if(selectedshape=="square"){
        selectedshape="";
    }
    else{
        selectedshape="square";
    }
});

btncircle.addEventListener("click",function(){
    if(selectedshape=="circle"){
        selectedshape="";
    }
    else{
        selectedshape="circle";
    }
});

btnrect.addEventListener("click",function(){
    if(selectedshape=="rectangle"){
        selectedshape="";
    }
    else{
        selectedshape="rectangle";
    }
});

btnline.addEventListener("click",function(){
    if(selectedshape=="line"){
        selectedshape="";
    }
    else{
        selectedshape="line";
    }
});

btnerase.addEventListener("click",function(){
    if(selectedshape=="erase"){
        selectedshape="";
    }
    else{
        selectedshape="erase";
    }
});

btnheart.addEventListener("click",function(){
    if(selectedshape=="heart"){
        selectedshape="";
    }
    else{
        selectedshape="heart";
    }
});

btntri.addEventListener("click",function(){
    if(selectedshape=="triangle"){
        selectedshape="";
    }
    else{
        selectedshape="triangle";
    }
});

btnpencil.addEventListener("click",function(){
    if(selectedshape=="pencil"){
        selectedshape="";
    }
    else{
        selectedshape="pencil";
    }
});

btnselect.addEventListener("click",function(){
    if(selectedshape=="select"){
        selectedshape="";
    }
    else{
        selectedshape="select";
    }
});

btnhexagon.addEventListener("click",function(){
    if(selectedshape=="hexagon"){
        selectedshape="";
    }
    else{
        selectedshape="hexagon";
    }
});

btnpentagon.addEventListener("click",function(){
    if(selectedshape=="pentagon"){
        selectedshape="";
    }
    else{
        selectedshape="pentagon";
    }
});

btnstar.addEventListener("click",function(){
    if(selectedshape=="star"){
        selectedshape="";
    }
    else{
        selectedshape="star";
    }
});

btnrightarrow.addEventListener("click",function(){
    if(selectedshape=="arrow_forward"){
        selectedshape="";
    }
    else{
        selectedshape="arrow_forward";
    }
});

btnleftarrow.addEventListener("click",function(){
    if(selectedshape=="arrow_back"){
        selectedshape="";
    }
    else{
        selectedshape="arrow_back";
    }
});

btnuparrow.addEventListener("click",function(){
    if(selectedshape=="arrow_upward"){
        selectedshape="";
    }
    else{
        selectedshape="arrow_upward";
    }
});

btndiamond.addEventListener("click",function(){
    if(selectedshape=="diamond"){
        selectedshape="";
    }
    else{
        selectedshape="diamond";
    }
});

btnclear.addEventListener("click",function(){
    savestate();
    shapes=[];
    selectedobj=-1;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx2.clearRect(0,0,canvas2.width,canvas2.height);
});

let isdrawing=false;
let startx,starty;

canvas.addEventListener('mousedown',function(event){
    savestate();

    if(selectedshape=="rectangle" ||selectedshape=="circle" ||selectedshape=="line" ||selectedshape=="erase" ||selectedshape=="triangle" ||selectedshape=="select" ||selectedshape=="square" ||selectedshape=="pencil" ||selectedshape=="hexagon" ||selectedshape=="pentagon" ||selectedshape=="star" ||selectedshape=="arrow_forward" ||selectedshape=="arrow_back" ||selectedshape=="arrow_upward" ||selectedshape=="diamond"){
        let rect=canvas.getBoundingClientRect();
        startx=(event.clientX-rect.left)*(canvas.width/rect.width);
        starty=(event.clientY-rect.top)*(canvas.height/rect.height);
        isdrawing=true;
    }

    if(selectedshape=="pencil"){
        shapes.push({
            type:"pencil",
            points:[{
                x:startx,
                y:starty
            }]
        });
    }
});

canvas.addEventListener("click",function(event){
    if(selectedshape=="heart"){
        let rect=canvas.getBoundingClientRect();
        startx=(event.clientX-rect.left)*(canvas.width/rect.width);
        starty=(event.clientY-rect.top)*(canvas.height/rect.height);

        let size=Number(btnrange.value);
        let x=startx;
        let y=starty;

        shapes.push({
            type:"heart",
            x:x,
            y:y,
            size:size
        });

        ctx.beginPath();
        ctx.moveTo(x,y-size/4);
        ctx.bezierCurveTo(x-0.5*(size),y-0.5*(size),x-size,y+0.25*(size),x,y+size);
        ctx.bezierCurveTo(x+size,y+0.25*(size),x+0.5*(size),y-0.5*(size),x,y-size/4);
        ctx.stroke();
    }
});

canvas.addEventListener('mousemove',function(event){
    if(isdrawing){
        let rect=canvas.getBoundingClientRect();
        currx=(event.clientX-rect.left)*(canvas.width/rect.width);
        curry=(event.clientY-rect.top)*(canvas.height/rect.height);

        if(selectedshape=="rectangle"){
            width=currx-startx;
            height=curry-starty;
            ctx2.strokeStyle="black";
            ctx2.lineWidth=2;
            ctx2.clearRect(0,0,canvas2.width,canvas2.height);
            ctx2.strokeRect(startx,starty,width,height);
        }
        else if(selectedshape=="circle"){
            let radius=Math.sqrt((currx-startx)**2+(curry-starty)**2);
            ctx2.strokeStyle="black";
            ctx2.lineWidth=2;
            ctx2.clearRect(0,0,canvas2.width,canvas2.height);
            ctx2.beginPath();
            ctx2.arc(startx,starty,radius,0,2*Math.PI);
            ctx2.stroke();
        }
        else if(selectedshape=="line"){
            ctx2.strokeStyle="black";
            ctx2.lineWidth=2;
            ctx2.clearRect(0,0,canvas2.width,canvas2.height);
            ctx2.beginPath();
            ctx2.moveTo(startx,starty);
            ctx2.lineTo(currx,curry);
            ctx2.stroke();
        }
        else if(selectedshape=="erase"){
            ctx.clearRect(currx-10,curry-10,20,20);
        }
        else if(selectedshape=="triangle"){
            ctx2.clearRect(0,0,canvas2.width,canvas2.height);
            ctx2.beginPath();
            ctx2.moveTo(startx,starty);
            ctx2.lineTo(currx,starty);
            ctx2.lineTo(startx+(currx-startx)/2,curry);
            ctx2.closePath();
            ctx2.stroke();
        }
        else if(selectedshape=="square"){
            ctx2.clearRect(0,0,canvas2.width,canvas2.height);
            let side=currx-startx;
            ctx2.strokeRect(startx,starty,side,side);
        }
        else if(selectedshape=="hexagon" ||selectedshape=="pentagon" ||selectedshape=="star" ||selectedshape=="arrow_forward" ||selectedshape=="arrow_back" ||selectedshape=="arrow_upward" ||selectedshape=="diamond"){
            ctx2.clearRect(0,0,canvas2.width,canvas2.height);
            ctx2.strokeStyle="black";
            ctx2.lineWidth=2;

            drawExtraShape(ctx2,{
                type:selectedshape,
                x1:startx,
                y1:starty,
                x2:currx,
                y2:curry
            });
        }
        else if(selectedshape=="pencil"){
            shapes[shapes.length-1].points.push({
                x:currx,
                y:curry
            });

            let points=shapes[shapes.length-1].points;

            ctx.beginPath();
            ctx.moveTo(points[points.length-2].x,points[points.length-2].y);
            ctx.lineTo(currx,curry);
            ctx.stroke();
        }
    }
});

canvas.addEventListener('mouseup',function(event){
    if(isdrawing==true){
        let rect=canvas.getBoundingClientRect();
        let currx=(event.clientX-rect.left)*(canvas.width/rect.width);
        let curry=(event.clientY-rect.top)*(canvas.height/rect.height);

        if(selectedshape=="rectangle"){
            let width=currx-startx;
            let height=curry-starty;

            shapes.push({
                type:"rectangle",
                width:width,
                height:height,
                x:startx,
                y:starty
            });

            ctx2.clearRect(0,0,canvas2.width,canvas2.height);
            ctx.strokeStyle="black";
            ctx.lineWidth=2;
            ctx.strokeRect(startx,starty,width,height);
        }
        else if(selectedshape=="circle"){
            let width=currx-startx;
            let height=curry-starty;
            let radius=Math.sqrt(width**2+height**2);

            shapes.push({
                type:"circle",
                radius:radius,
                x:startx,
                y:starty
            });

            ctx.strokeStyle="black";
            ctx.lineWidth=2;
            ctx2.clearRect(0,0,canvas2.width,canvas2.height);
            ctx.beginPath();
            ctx.arc(startx,starty,radius,0,2*Math.PI);
            ctx.stroke();
        }
        else if(selectedshape=="line"){
            ctx.strokeStyle="black";

            shapes.push({
                type:"line",
                x1:startx,
                y1:starty,
                x2:currx,
                y2:curry
            });

            ctx.lineWidth=2;
            ctx2.clearRect(0,0,canvas2.width,canvas2.height);
            ctx.beginPath();
            ctx.moveTo(startx,starty);
            ctx.lineTo(currx,curry);
            ctx.stroke();
        }
        else if(selectedshape=="triangle"){
            ctx2.clearRect(0,0,canvas2.width,canvas2.height);
            ctx.beginPath();

            shapes.push({
                type:"triangle",
                x1:startx,
                y1:starty,
                x2:currx,
                y2:curry,
                originalWidth:currx-startx,
                originalHeight:curry-starty
            });

            ctx.moveTo(startx,starty);
            ctx.lineTo(currx,starty);
            ctx.lineTo(startx+(currx-startx)/2,curry);
            ctx.closePath();
            ctx.stroke();
        }
        else if(selectedshape=="square"){
            ctx2.clearRect(0,0,canvas2.width,canvas2.height);
            let side=currx-startx;
            ctx.strokeRect(startx,starty,side,side);

            shapes.push({
                type:"square",
                startx:startx,
                starty:starty,
                side:side
            });
        }
        else if(selectedshape=="hexagon" ||selectedshape=="pentagon" ||selectedshape=="star" ||selectedshape=="arrow_forward" ||selectedshape=="arrow_back" ||selectedshape=="arrow_upward" ||selectedshape=="diamond"){
            let shape={
                type:selectedshape,
                x1:startx,
                y1:starty,
                x2:currx,
                y2:curry
            };

            shapes.push(shape);

            ctx2.clearRect(0,0,canvas2.width,canvas2.height);
            ctx.strokeStyle="black";
            ctx.lineWidth=2;
            drawExtraShape(ctx,shape);
        }
        else if(selectedshape=="select"){
            selectedobj=-1;

            for(let i=0;i<shapes.length;i++){
                let shape=shapes[i];

                if(shape.type=="square"){
                    if(startx>=Math.min(shape.startx,shape.startx+shape.side) &&startx<=Math.max(shape.startx,shape.startx+shape.side) &&starty>=Math.min(shape.starty,shape.starty+shape.side) &&starty<=Math.max(shape.starty,shape.starty+shape.side)){
                        selectedobj=i;
                    }
                }
                else if(shape.type=="rectangle"){
                    if(startx>=Math.min(shape.x,shape.x+shape.width) &&startx<=Math.max(shape.x,shape.x+shape.width) &&starty>=Math.min(shape.y,shape.y+shape.height) &&starty<=Math.max(shape.y,shape.y+shape.height)){
                        selectedobj=i;
                    }
                }
                else if(shape.type=="circle"){
                    let dist=Math.sqrt((shape.x-startx)**2+(shape.y-starty)**2);

                    if(dist<=shape.radius){
                        selectedobj=i;
                    }
                }
                else if(shape.type=="line"){
                    let dx=shape.x2-shape.x1;
                    let dy=shape.y2-shape.y1;
                    let t=((startx-shape.x1)*dx+(starty-shape.y1)*dy)/(dx*dx+dy*dy);

                    t=Math.max(0,Math.min(1,t));

                    let closestX=shape.x1+t*dx;
                    let closestY=shape.y1+t*dy;

                    let dist=Math.sqrt(
                        (startx-closestX)**2+(starty-closestY)**2
                    );

                    if(dist<=5){
                        selectedobj=i;
                    }
                }
                else if(shape.type=="heart" && (startx>=shape.x-shape.size &&startx<=shape.x+shape.size &&starty>=shape.y-shape.size/2 &&starty<=shape.y+shape.size)){
                    selectedobj=i;
                }
                else if(shape.type=="triangle" && (startx>=Math.min(shape.x1,shape.x2) && startx<=Math.max(shape.x1,shape.x2) && starty>=Math.min(shape.y1,shape.y2) && starty<=Math.max(shape.y1,shape.y2))) {
                    selectedobj=i;
                }
                else if( shape.type=="hexagon" || shape.type=="pentagon" || shape.type=="star" || shape.type=="arrow_forward" || shape.type=="arrow_back" || shape.type=="arrow_upward" || shape.type=="diamond" ) {
                    if(startx>=Math.min(shape.x1,shape.x2) && startx<=Math.max(shape.x1,shape.x2) && starty>=Math.min(shape.y1,shape.y2) && starty<=Math.max(shape.y1,shape.y2)){
                        selectedobj=i;
                    }
                }
            }

            redraw();
        }

        isdrawing=false;
    }
});

function redraw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.lineWidth=2;

    for(let i=0;i<shapes.length;i++){
        let shape=shapes[i];

        if(i==selectedobj){
            ctx.strokeStyle="blue";
        }
        else{
            ctx.strokeStyle="black";
        }

        if(shape.type=="rectangle"){
            ctx.strokeRect(shape.x,shape.y,shape.width,shape.height);
        }
        else if(shape.type=="circle"){
            ctx.beginPath();
            ctx.arc(shape.x,shape.y,shape.radius,0,2*Math.PI);
            ctx.stroke();
        }
        else if(shape.type=="heart"){
            ctx.beginPath();
            ctx.moveTo(shape.x,shape.y-shape.size/4);
            ctx.bezierCurveTo(shape.x-0.5*(shape.size),shape.y-0.5*(shape.size),shape.x-shape.size,shape.y+0.25*(shape.size),shape.x,shape.y+shape.size);
            ctx.bezierCurveTo(shape.x+shape.size,shape.y+0.25*(shape.size),shape.x+0.5*(shape.size),shape.y-0.5*(shape.size),shape.x,shape.y-shape.size/4);
            ctx.stroke();
        }
        else if(shape.type=="triangle"){
            ctx.beginPath();
            ctx.moveTo(shape.x1,shape.y1);
            ctx.lineTo(shape.x2,shape.y1);
            ctx.lineTo(shape.x1+(shape.x2-shape.x1)/2,shape.y2);
            ctx.closePath();
            ctx.stroke();
        }
        else if(shape.type=="line"){
            ctx.beginPath();
            ctx.moveTo(shape.x1,shape.y1);
            ctx.lineTo(shape.x2,shape.y2);
            ctx.stroke();
        }
        else if(shape.type=="square"){
            ctx.strokeRect(shape.startx,shape.starty,shape.side,shape.side);
        }
        else if(shape.type=="pencil"){
            let points=shape.points;

            ctx.beginPath();
            ctx.moveTo(points[0].x,points[0].y);

            for(let i=1;i<points.length;i++){
                ctx.lineTo(points[i].x,points[i].y);
            }

            ctx.stroke();
        }
        else if( shape.type=="hexagon" || shape.type=="pentagon" || shape.type=="star" || shape.type=="arrow_forward" || shape.type=="arrow_back" || shape.type=="arrow_upward" || shape.type=="diamond" ) {
            drawExtraShape(ctx,shape);
        }
    }
}

function undoAction(){
    if(redo.length>=max){
        redo.shift();
    }

    if(undo.length>0){
        redo.push({
            ImageData:ctx.getImageData(0,0,canvas.width,canvas.height),
            shapes:JSON.parse(JSON.stringify(shapes))
        });

        var prev=undo.pop();
        shapes=prev.shapes;
        ctx.putImageData(prev.ImageData,0,0);
    }
}

document.getElementById("undo").addEventListener("click",undoAction);

function redoAction(){
    if(redo.length>0){
        if(undo.length>=max){
            undo.shift();
        }

        undo.push({
            ImageData:ctx.getImageData(0,0,canvas.width,canvas.height),
            shapes:JSON.parse(JSON.stringify(shapes))
        });

        var next=redo.pop();
        shapes=next.shapes;
        ctx.putImageData(next.ImageData,0,0);
    }
}

document.getElementById("redo").addEventListener("click",redoAction);