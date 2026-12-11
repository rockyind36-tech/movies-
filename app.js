const movieContainer = document.getElementById("movieContainer");
const search = document.getElementById("search");

// Movies Show
function showMovies(data){

movieContainer.innerHTML = "";

data.forEach(movie=>{

const card = document.createElement("div");

card.classList.add("card");

card.innerHTML=`

<img src="${movie.image}" alt="${movie.title}">

<h3>${movie.title}</h3>

<div class="buttons">

<button class="playBtn">▶ Play</button>

<button class="trailerBtn">Trailer</button>

</div>

`;

movieContainer.appendChild(card);

// Trailer Button
card.querySelector(".trailerBtn").addEventListener("click",()=>{

window.open(movie.trailer,"_blank");

});

// Play Button
card.querySelector(".playBtn").addEventListener("click",()=>{

alert("Now Playing : " + movie.title);

});

});

}

showMovies(movies);

// Search Movie

search.addEventListener("keyup",()=>{

const value = search.value.toLowerCase();

const filterMovies = movies.filter(movie=>{

return movie.title.toLowerCase().includes(value);

});

showMovies(filterMovies);

});

const popup = document.getElementById("popup");
const popupImage = document.getElementById("popupImage");
const popupTitle = document.getElementById("popupTitle");
const popupTrailer = document.getElementById("popupTrailer");
const closePopup = document.getElementById("closePopup");

document.addEventListener("click",function(e){

if(e.target.closest(".card")){

const title=e.target.closest(".card").querySelector("h3").innerText;

const movie=movies.find(m=>m.title===title);

if(movie){

popup.style.display="flex";

popupImage.src=movie.image;

popupTitle.innerText=movie.title;

popupTrailer.href=movie.trailer;

}

}

});

closePopup.onclick=()=>{

popup.style.display="none";

};

window.onclick=(e)=>{

if(e.target===popup){

popup.style.display="none";

}

};

// Favorite Movies

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function addToFavorite(movie){

if(!favorites.find(m=>m.title===movie.title)){

favorites.push(movie);

localStorage.setItem("favorites",JSON.stringify(favorites));

alert(movie.title + " added to My List ❤️");

}else{

alert("Already Added");

}

}