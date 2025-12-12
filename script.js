const apikey = "34469dd6e995c17217ba5967aa2a38c9";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const serchBox = document.querySelector(".Serach input");
const serchBtn = document.querySelector(".Serach button");
const weahterIcon = document.querySelector(".Weather-icones");
// checkWeather status function 

function checKWeather(city) {
  fetch(`${apiUrl} ${city} &appid=${apikey}`)
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      if(data.cod === "404"){
        document.querySelector(".error").style.display = "block"
        return;
      }
   
      document.querySelector(".city").innerHTML = data.name;
      document.querySelector(".temp").innerHTML =
        Math.round(data.main.temp) + "°C";
      document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
      document.querySelector(".wind").innerHTML = data.wind.speed;

      if (data.weather[0].main == "clouds") {
        weahterIcon.src = "images/clouds.png";
      } else if (data.weather[0].main == "Clear") {
        weahterIcon.src = "images/clear.png";
      } else if (data.weather[0].main == "Rain") {
        weahterIcon.src = "images/rain.png";
      } else if (data.weather[0].main == "Drizzle") {
        weahterIcon.src = "images/drizzle.png";
      } else if (data.weather[0].main == "Mist") {
        weahterIcon.src = "images/mist.png";
      }
    });
}

function name(params) {
    
}

serchBtn.addEventListener("click", () => {
  let city = serchBox.value;

  checKWeather(city);
});

darkBtn