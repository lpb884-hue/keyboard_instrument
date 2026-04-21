var key_color_map = {
  q: "white",
  w: "green",
  e: "red",
  r: "teal",
  t: "darkgreen",
  y: "plum",
  u: "indigo",
  i: "orange",
  o: "azure",
  p: "orange",
  a: "salmon",
  s: "darkblue",
  d: "hotpink",
  f: "aqua",
  g: "yellow",
  h: "gray",
  j: "black",
  k: "darkgray",
  l: "firebrick",
  z: "goldenrod",
  x: "coral",
  c: "darkgoldenrod",
  v: "lime",
  b: "violet",
  n: "lightyellow",
  m: "orange"
};

var typed_text_container = document.getElementById("typed_text");

document.body.addEventListener("keydown", function (keypress_event) {
  var key = keypress_event.key.toLowerCase();

  document.getElementById("key_display").innerHTML = key;

  var new_element = document.createElement("span");
  new_element.innerHTML = key;
  new_element.style.fontSize = "12px";
  new_element.style.color = "white";
  new_element.style.marginRight = "6px";
  typed_text_container.appendChild(new_element);

  document.body.style.backgroundColor = key_color_map[key] || "yellowgreen";
});
