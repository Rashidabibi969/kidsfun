function subscribeNow(){
document.getElementById("popup").style.display="block";
}
function goYoutube(){
window.open("https://www.youtube.com/@GiggliBee.Kashif","_blank");
}
// Button events
document.getElementById("subscribeBtn").addEventListener("click",subscribeNow);
document.getElementById("youtubeBtn").addEventListener("click",goYoutube);
document.getElementById("popupBtn").addEventListener("click",goYoutube);
// Show popup after 3 seconds
window.addEventListener("load",function(){
setTimeout(subscribeNow,3000);
});