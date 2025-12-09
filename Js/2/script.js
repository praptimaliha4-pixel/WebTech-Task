let images = [
    "https://images.pexels.com/photos/2265876/pexels-photo-2265876.jpeg?cs=srgb&dl=pexels-vince-2265876.jpg&fm=jpg", 
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkt0IQNxY89pPWLhjGV4E_28hmvCYAlglTyJ1HRMbmb6iCwnFkDk-Tmpo&s", 
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsuq3ScK7bHFYkSsJWIV58GfaEraQDwIt-Z6mBOcoe2-Pc7yBkRieh5zk&s", 
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8iaKIckha6cULA_Qme1ukN8gATeNhqRAX3g&s", 
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVkcfxVsK1qe-O-N7Tyw8T6JFvi-sXBJg-_w&s", 
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf_bUb1W5_mCyE14VOfbRyzeldc1-9ns0OZg&s"  

];

let index = 0;
let slider = document.getElementById("slider");

slider.src = images[index];

function nextImage() {
    index = (index + 1) % images.length;
    slider.src = images[index];
}

function previousImage() {
    index = (index - 1 + images.length) % images.length;
    slider.src = images[index];
}

setInterval(nextImage, 3000);

