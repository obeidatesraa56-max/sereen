
let zoomLevel=1;
function zoomIn(){
zoomLevel+=0.1;
document.body.style.transform="scale("+zoomLevel+")";
document.body.style.transformOrigin="top center";
}
function zoomOut(){
zoomLevel-=0.1;
if(zoomLevel<0.6)zoomLevel=0.6;
document.body.style.transform="scale("+zoomLevel+")";
document.body.style.transformOrigin="top center";
}
function zoomReset(){
zoomLevel=1;
document.body.style.transform="scale(1)";
}
