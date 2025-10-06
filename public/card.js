 const dropdown = document.querySelector(".dropdown");
  const selected = dropdown.querySelector(".dropdown-selected");
  const options = dropdown.querySelector(".dropdown-options");
  const optionItems = dropdown.querySelectorAll(".dropdown-option");

  selected.addEventListener("click", () => {
    options.style.display = options.style.display === "block" ? "none" : "block";
  });

  optionItems.forEach(option => {
    option.addEventListener("click", () => {
      selected.textContent = option.textContent;
      options.style.display = "none";
    });
  });

  // Optional: Close dropdown if clicked outside
  document.addEventListener("click", function(event) {
    if (!dropdown.contains(event.target)) {
      options.style.display = "none";
    }
  });


//   satrt toggle menu


const menues = document.getElementById('menue');

menues.addEventListener('click', () => {
  const sp1 = menues.querySelector('.spana1');
  const sp2 = menues.querySelector('.spana2');
  const sp3 = menues.querySelector('.spana3');
  const navbar = document.querySelector('.navbar');
  const Anhcoretag = document.querySelector('.Anhcoretag');

  sp1.classList.toggle('rotate45');
  sp2.classList.toggle('rotate45revers');
  sp3.classList.toggle('hiddens');

  navbar.classList.toggle('height');
  Anhcoretag.classList.toggle('visibility');

  console.log('menu toggled');
});

function animations(){
  let sectionimages = document.getElementById('sectionimages')
  let viewpoint = sectionimages.getBoundingClientRect()
  let checks = viewpoint.top < window.innerHeight && viewpoint.bottom > 0;
  if(!sectionimages){
    alert('id is not exits')
  }
  if(checks ){
    sectionimages.classList.add('show')
    
  }else{
    sectionimages.classList.remove('show')
    }

}
animations()
window.addEventListener('load' , animations)
window.addEventListener('scroll' , animations)

function animationBox () {
  let box = document.querySelectorAll('#box')
box.forEach((e)=>{
  let ViewPoints = e.getBoundingClientRect()
  let checksBox = ViewPoints.top < window.innerHeight && ViewPoints.bottom > 0
  if(!box){
    alert('Id is not Exits')
  }
  if(checksBox){
    e.classList.add('boxShow')
  }else{
    e.classList.remove('boxShow')
  }
})
}
animationBox()
window.addEventListener('load' , animationBox)
window.addEventListener('scroll' , animationBox)

function animationimages () {
  let box = document.querySelectorAll('#boximage')
box.forEach((e)=>{
  let ViewPoints = e.getBoundingClientRect()
  let checksBox = ViewPoints.top < window.innerHeight && ViewPoints.bottom > 0
  if(!box){
    alert('Id is not Exits')
  }
  if(checksBox){
    e.classList.add('boxShowimage')
  }else{
    e.classList.remove('boxShowimage')
  }
})
}
animationimages()
window.addEventListener('load' , animationimages)
window.addEventListener('scroll' , animationimages)


function animationProfile () {
  let box = document.querySelectorAll('#boxProfile')
box.forEach((e)=>{
  let ViewPoints = e.getBoundingClientRect()
  let checksBox = ViewPoints.top < window.innerHeight && ViewPoints.bottom > 0
  if(!box){
    alert('Id is not Exits')
  }
  if(checksBox){
    e.classList.add('boxProfile')
  }else{
    e.classList.remove('boxProfile')
  }
})
}
animationProfile()
window.addEventListener('load' , animationProfile)
window.addEventListener('scroll' , animationProfile)


function animationScore() {
  let boxes = document.querySelectorAll('#increas');

  boxes.forEach((e) => {
    let viewPoints = e.getBoundingClientRect();
    let isVisible = viewPoints.top < window.innerHeight && viewPoints.bottom > 0;

    if (!e) {
      console.warn('Element with ID "increas" not found');
      return;
    }

    if (isVisible ) {
      let num = 200;
      let interval = setInterval(() => {
        if (num <= 380) {
          e.innerHTML = num;
          num++;
        } else {
          clearInterval(interval);
        }
      }, 20); 
    } else if (!isVisible) {
      e.innerHTML = '200';
         }
  });
}


window.addEventListener('load', animationScore);
window.addEventListener('scroll', animationScore);


function animationuniqueBox () {
  let box = document.querySelectorAll('#uniqueBox')
box.forEach((e)=>{
  let ViewPoints = e.getBoundingClientRect()
  let checksBox = ViewPoints.top < window.innerHeight && ViewPoints.bottom > 0
  if(!box){
    alert('Id is not Exits')
  }
  if(checksBox){
    e.classList.add('showUniuewBox')
  }else{
    e.classList.remove('showUniuewBox')
  }
})
}
animationuniqueBox()
window.addEventListener('load' , animationuniqueBox)
window.addEventListener('scroll' , animationuniqueBox)


function animationprofileitems () {
  let box = document.querySelectorAll('#profileitems')
box.forEach((e)=>{
  let ViewPoints = e.getBoundingClientRect()
  let checksBox = ViewPoints.top < window.innerHeight && ViewPoints.bottom > 0
  if(!box){
    alert('Id is not Exits')
  }
  if(checksBox){
    e.classList.add('showprofileitems')
  }else{
    e.classList.remove('showprofileitems')
  }
})
}
animationprofileitems()
window.addEventListener('load' , animationprofileitems)
window.addEventListener('scroll' , animationprofileitems)
