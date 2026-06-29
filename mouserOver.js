// for mouseover

 let abc=document.querySelector("#abc");

 abc.addEventListener("mouseover", ()=>{
    abc.style.backgroundColor="Orange";
 });

 //ab agar bahir ayye tou
  abc.addEventListener("mouseout", ()=>{
    abc.style.backgroundColor="brown";
 });

 //mouseMove jidr mouse gya udhr x y axis par bateyy k kidr gya hai sari window par apply ho ga
//  window.addEventListener("mousemove",(dets)=>{
//  console.log(dets);
//  })

 // ab hm chhatay hain k jb mouse move karay to box bho udhr jayey
 // top sy bottom y axis
 // left to right y axis
 // aur yeh k top left tb kaam krta jb position absolute ho
 window.addEventListener("mousemove",(dets)=>{
//  console.log(dets.clientX, dets.clientY);
 abc.style.top=dets.clientY + "px";
 abc.style.left=dets.clientX + "px";
 })


 abc.addEventListener("click", (dets)=>{ // dets aik event object hai
 console.log(dets);
 });
 // target wohi hota jis par actual emin click  huwa
 // type: hota k event ki type kya liek above walay par click hai
 //preventDefault(); yeh form k leiyy hota hai submission sy rokta hota
 // is k leiyy hm form.addEventListener ("submit",(dets)=>{dets.preventDefault();});