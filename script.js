const images = [
  {
    name: "",
    src: "https://images.unsplash.com/photo-1796415048485-70a18fc2d50c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "",
    src: "https://images.unsplash.com/photo-1792675846364-a97747f06d3b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "",
    src: "https://images.unsplash.com/photo-1660157849309-486a1cac6cf7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
];

const imgDiv = document.getElementsByClassName("image")[0];
const nextBtn = document.getElementsByClassName("next_btn")[0];

imgDiv.src = images[0].src;

let currentIndex = 0;
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length; // 1%4
  imgDiv.src = images[currentIndex].src;
});

// FOR SECTION TWO ///
const secImgContainer = document.getElementsByClassName(
  "images_container_sub",
)[0];
const nextBtn2 = document.getElementsByClassName("next_btn2")[0];
for (let i = 0; i < images.length; i++) {
  const secImg = document.createElement("img");
  secImg.classList.add("sec_img");
  secImg.src = images[i].src;
  secImgContainer.append(secImg);
}
let index = 0;
const width = 300;
nextBtn2.addEventListener("click", () => {
  if (index === images.length - 1) {
    index = 0;
    secImgContainer.style.transform = `translateX(-${index * width}px)`;

    return;
  }
  index += 1;
  secImgContainer.style.transform = `translateX(-${index * width}px)`;
});
