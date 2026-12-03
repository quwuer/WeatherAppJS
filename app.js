const apiKey = '1e7347c7422da5a21426ed1cb10566e8';
const cityInput = document.querySelector('.cityInput')
const form = document.querySelector('form');
const card = document.querySelector('.card');


form.addEventListener('submit', async e => {
  e.preventDefault();
  showCardWhileWaiting();

  const cityName = cityInput.value;
  cityInput.value = '';

  if(cityName){
    const data = await getWeatherData(cityName);
    showCard(data);
  }else{
    showError('Please enter valid city name');
  }
  
})

async function getWeatherData(cityName){
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;
  
  try{
    const res = await fetch(apiUrl);
    
    if(!res.ok){
      throw new Error('Cant fetch data');
    }

    const data = await res.json();
    return data;
  }catch (error) {
    showError(error)
  }
}

function showCard(data){
  const cityName = document.createElement('p');
  cityName.className = 'cityNameDisplay';
  cityName.textContent = data.name;

  const emoji = document.createElement('p');
  emoji.className = 'emojiDisplay';
  emoji.textContent = getEmoji(data.weather[0].icon);

  const temperature = document.createElement('p');
  temperature.className = 'temperatureDisplay';
  temperature.textContent = data.main.temp + '°';

  const description = document.createElement('p');
  description.className = 'descriptionDisplay';
  description.textContent = data.weather[0].description;

  card.innerHTML = '';
  card.style.display = 'flex';
  card.classList.remove('loading');

  card.append(cityName, emoji, temperature, description);
  console.log(data);
}

function showError(message){
  const errorP = document.createElement('p');
  errorP.className = 'errorDisplay';
  errorP.textContent = message;

  card.innerHTML = '';
  card.style.display = 'flex';
  card.classList.remove('loading');

  card.appendChild(errorP);
}

function getEmoji(iconCode){
  switch (iconCode) {
    case "01d":
      return "☀️"; // Clear sky (day)
    case "01n":
      return "🌙"; // Clear sky (night)
    case "02d":
      return "⛅"; // Few clouds (day)
    case "02n":
    case "03d":
    case "03n":
    case "04d":
    case "04n":
      return "☁️"; // Clouds
    case "09d":
    case "09n":
    case "10n":
      return "🌧️"; // Rain / Shower rain
    case "10d":
      return "🌦️"; // Rain (day)
    case "11d":
    case "11n":
      return "⛈️"; // Thunderstorm
    case "13d":
    case "13n":
      return "❄️"; // Snow
    case "50d":
    case "50n":
      return "🌫️"; // Mist / Fog
    default:
      return "🌡️"; // Fallback
  }
}

function showCardWhileWaiting(){
  card.innerHTML = '';
  card.style.display = 'flex';
  card.classList.add('loading');
}