let images =[
        "/home/user/Desktop/Image Gallery/img1.png",
        "/home/user/Desktop/Image Gallery/img2.png",
        "/home/user/Desktop/Image Gallery/img3.png",
        "/home/user/Desktop/Image Gallery/img4.png" ];
let index = 0;  

function showImage(n) {
   index = n;
document.getElementById("slide").src = index[images];
 }
 
 function next() {
  index++;
     if (index < images.length)
     {
       showImage(n);
       }
 function previous() {
     index--;
   if (index > 0 )
   {
   showImage(n);
   }
function startSlide() {
 setInterval(next,2000)
  showImage(n);
 }
 
