import { fetchWeather } from "./weatherAPI.js";

const cities = [
  { name: "대한민국 서울 KR", lat: 37.57, lon: 126.98 },
  { name: "프랑스 파리 FR", lat: 48.85, lon: 2.35 },
  { name: "일본 도쿄 JP", lat: 35.69, lon: 139.69 },
  { name: "미국 뉴욕 US", lat: 40.71, lon: -74.01 },
  { name: "영국 런던 GB", lat: 51.51, lon: -0.13 }
];

const citySelect = document.getElementById("city-select");
const weatherBox = document.getElementById("weather-box");

function cityInfoHTML(city) {
  return (
    "<p>📍 " + city.name + " 정보</p>" +
    "<ul>" +
    "<li>위도(Latitude): " + city.lat + "</li>" +
    "<li>경도(Longitude): " + city.lon + "</li>" +
    "</ul>"
  );
}

async function showWeather(city) {
  weatherBox.innerHTML = cityInfoHTML(city) + "<p>실시간 날씨 로딩 중... ⏳</p>";

  try {
    const current = await fetchWeather(city.lat, city.lon);

    weatherBox.innerHTML =
      cityInfoHTML(city) +
      "<p>🌍 " + city.name + " 실시간 날씨</p>" +
      "<ul>" +
      "<li>🌡️ 현재 기온: " + current.temperature_2m + "°C</li>" +
      "<li>💧 현재 습도: " + current.relative_humidity_2m + "%</li>" +
      "</ul>";
  } catch (error) {
    weatherBox.innerHTML = cityInfoHTML(city) + "<p>⚠️ 날씨 정보를 불러오지 못했습니다.</p>";
  }
}

citySelect.addEventListener("change", function () {
  const selectedCity = cities[citySelect.selectedIndex];
  showWeather(selectedCity);
});

showWeather(cities[0]);
