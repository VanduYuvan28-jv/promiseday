function checkPassword() {
  const pass = document.getElementById("password").value;
  if (pass === "5kinderjoy") {
    window.location.href = "key.html";
  } else {
    alert("Wrong password 💔 (hint: surprise pathi kekama irundha enna vangitharen nu promise panen??)");
  }
}

function findKey(correct) {
  if (correct) {
    window.location.href = "vault.html";
  } else {
    alert("No key here 👀");
  }
}

function nextPage(page) {
  window.location.href = page;
}

function sendWhatsApp() {
  const text = document.getElementById("reply").value;
  const msg = `Hey ❤️%0AThese are my promises to you:%0A%0A${encodeURIComponent(text)}%0A%0A— Jeevita 💙`;
  window.open(`https://wa.me/919344957994?text=${msg}`, "_blank");
}
