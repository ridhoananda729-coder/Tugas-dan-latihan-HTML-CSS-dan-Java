const weatherData = {
  Jakarta: { temperature: 30, condition: "Cerah" },
  Bandung: { temperature: 24, condition: "Berawan" },
  Surabaya: { temperature: 32, condition: "Panas" },
  Medan: { temperature: 28, condition: "Hujan Ringan" },
  samarinda: { temperature: 25, condition: "mendung" },
};

function showWeather() {
  const city = document.getElementById("cityInput").value;

  if (weatherData[city]) {
    const data = weatherData[city];
    console.log(`--- Data Cuaca Ditemukan ---`);
    console.log(`Kota: ${city}`);
    console.log(`Suhu: ${data.temperature}°C`);
    console.log(`Kondisi: ${data.condition}`);
    console.log(`----------------------------`);
  } else {
    console.log(
      "Data cuaca untuk kota tersebut tidak tersedia. Coba: Jakarta, Bandung, Surabaya, atau Medan."
    );
  }
}

document.getElementById("btnShow").addEventListener("click", showWeather);

document.getElementById("cityInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    showWeather();
  }
});
