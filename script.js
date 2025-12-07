var count = 0;
var show = document.getElementById("cart-count");
var btn = document.getElementsByClassName("cart-btn");

for (var i = 0; i < btn.length; i++) {
  btn[i].onclick = function () {
    count = count + 1;
    show.innerHTML = count;
    alert("Added to cart");
  };
}
