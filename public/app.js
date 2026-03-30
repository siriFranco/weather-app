async function fetchWeather() {
  const city = document.getElementById('city').value;
  const res = await fetch(`/api/weather?city=${city}`);
  const data = await res.json();
  console.log(data);
}