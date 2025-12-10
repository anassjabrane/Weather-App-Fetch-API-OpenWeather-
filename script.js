// const apiey = "34469dd6e995c17217ba5967aa2a38c9"
// const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=fes"

// async function checKWeather() {
//     const reponse = await fetch(apiUrl `&appid=${apikey}`);
//     var data = await reponse.json();

//     console.log(data);
    
// }
// checKWeather();

// document.querySelector(".city").innerHTML = data.name;
// document.querySelector(".temp").innerHTML = data.main.tem;
// document.querySelector(".humidity").innerHTML = data.main.humidity;
// document.querySelector(".wind").innerHTML = data.main.speed;



const apikey = "34469dd6e995c17217ba5967aa2a38c9";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=fes";

async function checKWeather(){
    const response = await fetch(`${apiUrl}&appid=${apikey}`);
    const data = await response.json();

    console.log(data);

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = data.main.temp;
    document.querySelector(".humidity").innerHTML = data.main.humidity;
    document.querySelector(".wind").innerHTML = data.wind.speed;
}

checKWeather();

