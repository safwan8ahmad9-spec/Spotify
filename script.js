console.log('i am here  ');
  let curentSong=new Audio();
  let songs;
function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
}
async function getsongs(){
let a= await fetch("http://127.0.0.1:5500/songs.html")
let response=await a.text();

let div = document.createElement("div")
div.innerHTML = response;
 let as= div.getElementsByTagName("a")
 let songs=[]
 for (let i = 0; i < as.length; i++) {
    const element = as[i];
    if(element.href.endsWith(".mp3") || element.href.endsWith(".m4a")){
        songs.push(element.href.split("/sog/")[1])
    }
    
 }
return songs 
}
const playmusic= (track,pause=false)=>{
   curentSong.src="/sog/"+track
  if (!pause) {
        curentSong.play()
        play.src = "img/pause.svg"
    }
   document.querySelector(".songinfo").innerHTML=decodeURI(track);
   document.querySelector(".songtime").innerHTML="00:00/00:00";
}

 async function main(){
  songs= await getsongs()
 playmusic(songs[0],true)
 let songul=document.querySelector(".songlist").getElementsByTagName("ul")[0]
 for (const song of songs) {
    let decodesong=decodeURI(song)
    songul.innerHTML= (songul.innerHTML+`
    <li>
            <img src="img/music.svg"  class="invert">
            <div class="info ">
                <div class="songname">${decodesong}</div>
                <div class="artist">Harry</div></div>
                <div class="playnow">
                    <img  src="img/play.svg" alt="" class="invert">
                </div>             
    </li>`);
    
 }
 // play the first song
Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach(e => {
   e.addEventListener("click",element=>{
      console.log(e.querySelector(".info").firstElementChild.innerHTML);
      playmusic(e.querySelector(".info").firstElementChild.innerHTML)
   })     
});
 play.addEventListener("click",()=>{
    if(curentSong.paused){
       curentSong.play()
       play.src="img/pause.svg";
   }
   else {curentSong.pause()
      play.src="img/play.svg"
   }
 })
 curentSong.addEventListener("timeupdate",()=>{
   document.querySelector(".songtime").innerHTML=secondsToMinutesSeconds(curentSong.currentTime)+"/"+secondsToMinutesSeconds(curentSong.duration)
 document.querySelector(".circle").style.left = (curentSong.currentTime / curentSong.duration) * 100 + "%";
})
document.querySelector(".seekbar").addEventListener("click",(e)=>{
   let percent=(e.offsetX / e.target.getBoundingClientRect().width) * 100;
   document.querySelector(".circle").style.left = percent + "%";
      curentSong.currentTime = ((curentSong.duration) * percent) / 100
})
document.querySelector(".hamburger").addEventListener("click",()=>{
   document.querySelector(".left").style.left="0"
})
document.querySelector(".close").addEventListener("click",()=>{
   document.querySelector(".left").style.left="-120%"
})
previous.addEventListener("click",()=>{
   console.log("previous");
})
next.addEventListener("click",()=>{
    let index = songs.indexOf(curentSong.src.split("/").slice(-1)[0]);
 if((index+1) > songs.length ){
   playmusic(songs[index+1])}
   
})
}
main()