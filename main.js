document.body.onkeydown = function(keypress_event){
  var key = keypress_event.key;
  document.getElementById("key_display").innerHTML = key;
};

var font_size = 97;

document.body.onkeydown = function(keypress_event){
  var key = keypress_event.key;
  var new_element = document.createElement("h1");
  new_element.innerHTML = key;
  font_size = font_size + 20;
  new_element.style.fontSize = font_size + "px";
  document.body.appendChild(new_element);
};

document.body.onkeydown = function(keypress_event){
  var key = keypress_event.key;
  if (key == "r") {
    document.body.style.backgroundColor = "teal";
  } else if (key == "t") {
    document.body.style.backgroundColor = "darkgreen";
  } else if (key == "g") {
    document.body.style.backgroundColor = "yellow";
  } else if (key == "y") {
    document.body.style.backgroundColor = "plum";
  } else if (key == "p") {
    document.body.style.backgroundColor = "orange";
  } else if (key == "o") {
    document.body.style.backgroundColor = "brown";
  } else if (key == "b") {
    document.body.style.backgroundColor = "violet";
  } else if (key == "v") {
    document.body.style.backgroundColor = "lime";
  } else if (key == "l") {
    document.body.style.backgroundColor = "firebrick";
  } else if (key == "f") {
    document.body.style.backgroundColor = "aqua";
  } else if (key == "=q") {
    document.body.style.backgroundColor = "white";
  } else if (key == "w") {
    document.body.style.backgroundColor = "green";
  } else if (key == "e") {
    document.body.style.backgroundColor = "red";
  } else if (key == "r") {
    document.body.style.backgroundColor = "blue";
  } else if (key == "u") {
    document.body.style.backgroundColor = "indigo";
  } else if (key == "i") {
    document.body.style.backgroundColor = "orange";
  } else if (key == "o") {
    document.body.style.backgroundColor = "azure";
  } else if (key == "a") {
    document.body.style.backgroundColor = "salmon";
  } else if (key == "s") {
    document.body.style.backgroundColor = "darkblue";
  } else if (key == "d") {
    document.body.style.backgroundColor = "hotpink";
  } else if (key == "h") {
    document.body.style.backgroundColor = "gray";
  } else if (key == "j") {
    document.body.style.backgroundColor = "black";
  } else if (key == "k") {
    document.body.style.backgroundColor = "darkgray";
  } else if (key == "z") {
    document.body.style.backgroundColor = "goldenrod";
  } else if (key == "x") {
    document.body.style.backgroundColor = "coral";
  } else if (key == "c") {
    document.body.style.backgroundColor = "darkgoldenrod";
  } else if (key == "n") {
    document.body.style.backgroundColor = "lightyellow";
  } else if (key == "m") {
     document.body.style.backgroundColor = "orange";
  } else {
    document.body.style.backgroundColor = "yellowgreen";
  }
};
