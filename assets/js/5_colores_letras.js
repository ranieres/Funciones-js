let color = ""; 

document.addEventListener("keydown", function(event){
       const div1 =document.getElementById('key');
       const div2 =document.getElementById('key2');


  if (event.key === "a" || event.key === "A") {
    color = "pink";
    div1.style.backgroundColor = color;
  } 
  else if (event.key === "s" || event.key === "S") {
    color = "orange";
    div1.style.backgroundColor = color;
  } 
  else if (event.key === "d" || event.key === "D") {
    color = "skyblue";
    div1.style.backgroundColor = color;
  }

 
  else if (event.key === "q" || event.key === "Q") {
    color = "purple";
        div2.style.backgroundColor = color;
  } 
  else if (event.key === "w" || event.key === "W") {
    color = "grey";
        div2.style.backgroundColor = color;
  } 
  else if (event.key === "e" || event.key === "E") {
    color = "brown";
        div2.style.backgroundColor = color;
  }
});


 

