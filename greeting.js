function initGreeting() {
  const params = new URLSearchParams(window.location.search);
  let name = params.get('n') ? decodeURIComponent(params.get('n')) : "";

  if (name) {
    document.getElementById("main-greeting").innerText =
      `🙏 ${name} जी को गणेश चतुर्थी की हार्दिक शुभकामनाएं 🙏`;
    document.getElementById("from-msg").innerText =
      `आपके मित्र ${name} की तरफ से।`;
  }
}

window.onload = initGreeting;
