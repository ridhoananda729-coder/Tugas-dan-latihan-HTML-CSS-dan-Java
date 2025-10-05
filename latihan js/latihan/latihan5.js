function ubahKonten() {
  const judul = document.getElementById("judul");
  const paragraf = document.getElementById("paragraf");

  judul.textContent = "Judul Berubah!";
  paragraf.textContent = "Paragraf ini juga berubah setelah klik tombol.";

  judul.style.color = "green";
  judul.style.fontSize = "30px";

  paragraf.style.backgroundColor = "#e6f3c7";
  paragraf.style.padding = "10px";
  paragraf.style.borderRadius = "8px";

  console.log("Konten berhasil diubah!");
}

function resetKonten() {
  const judul = document.getElementById("judul");
  const paragraf = document.getElementById("paragraf");

  judul.textContent = "Judul Asli";
  paragraf.textContent = "Ini adalah teks awal paragraf.";

  judul.style.color = "#2c2d32";
  judul.style.fontSize = "2em";

  paragraf.style.backgroundColor = "transparent";
  paragraf.style.padding = "0";
  paragraf.style.borderRadius = "0";

  console.log("Konten sudah direset!");
}
