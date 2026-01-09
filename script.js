script.js
function downloadReel() {
  let url = document.getElementById("url").value;
  if (!url.includes("instagram.com")) {
    document.getElementById("msg").innerText = "Valid Instagram link daalo";
    return;
  }
  window.open("https://snapinsta.app/action.php?url=" + url);
}
