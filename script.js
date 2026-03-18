function scrollToMenu() {
  document.getElementById("menu").scrollIntoView({
    behavior: "smooth"
  });
}

function scrollToContact() {
  document.getElementById("kontak").scrollIntoView({
    behavior: "smooth"
  });
}

function orderWA(nama, harga) {
  let pesan = `Halo IYUPP, saya ingin pesan ${nama} harga Rp ${harga}`;
  let url = `https://wa.me/6283878048539?text=${encodeURIComponent(pesan)}`;
  window.open(url, "_blank");
}