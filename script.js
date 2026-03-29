let yes = document.querySelector("#btn1");
let no = document.getElementById("btn2");
let N = document.getElementById("btn3");
let img = document.getElementById("img1");
let text = document.getElementById("txt");
let i = (j = 0);
const Sad_Img = {
  0: "cry1.jpg",
  1: "cry2.jpg",
  2: "cry3.jpg",
  3: "cry4.png",
};
const Happy_Img = {
  0: "happy1.jpg",
  1: "happy2.jpg",
  2: "happy3.jpg",
  3: "happy4.png",
};
function YesClicked() {
  // alert("yes clicked");
  text.innerText = "I KNEW IT!";
  let size = Object.keys(Happy_Img).length;
  valueHappy = Happy_Img[j % size];
  no.setAttribute("hidden", true);
  console.log(valueHappy);
  img.setAttribute("src", valueHappy);
  j++;
}
function NoClicked() {
  // alert('No clicked');

  text.innerText = "really!!🥺🥺";
  let size = Object.keys(Sad_Img).length;
  let valueSad = Sad_Img[i % size];
  console.log(valueSad);
  img.setAttribute("src", valueSad);
  i++;
}
function move_btn() {
  let TOP = Math.random() * (95 - 10) + 10;
  let RIGHT = Math.random() * (95 - 10) + 10;
  no.style.top = `${TOP}vh`;
  no.style.right = `${RIGHT}vw`;
  NoClicked();
}
yes.addEventListener("click", YesClicked);
no.addEventListener("click", NoClicked);
no.addEventListener("mouseover", move_btn);
