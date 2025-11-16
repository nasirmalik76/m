document.getElementById("brightnessBtn").addEventListener("click", function() {
  document.body.classList.toggle("dark-mode");
});
//serch box style
const searchBox= document.getElementById("searchBox");
const words=["Geeksforgeeks Courses","Data Structures And Algorithms"," Complete Interview Preparation"," Mast do SDE Sheet Prectice","Learn Python ,Java , C++"];
let wordIndex= 0;
let charIndex= 0;
let isDeleting = false;
function typeEffect(){
  const currentWord = words[wordIndex];
  const displayedText = currentWord.substring(0, charIndex);
  searchBox.setAttribute("placeholder", displayedText);
  if (!isDeleting && charIndex < currentWord.length) {
    charIndex++;
    setTimeout(typeEffect, 100); // typing speed
  } else if (isDeleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 50); // deleting speed
  } else {
    if (!isDeleting) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
    } else {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(typeEffect, 200); 
}
  }
}
window.addEventListener("DOMContentLoaded", typeEffect);