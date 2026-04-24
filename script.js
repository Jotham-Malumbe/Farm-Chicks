const prices = {
  broilers: 120,
  layers: 150,
  kienyeji: 200
};

// update total price live
function updateTotal() {

  let b = document.getElementById("broilersQty").value || 0;
  let l = document.getElementById("layersQty").value || 0;
  let k = document.getElementById("kienyejiQty").value || 0;

  let total =
    (b * prices.broilers) +
    (l * prices.layers) +
    (k * prices.kienyeji);

  document.getElementById("total").innerText = "Total: KES " + total;
}

// send WhatsApp order
function sendWhatsAppOrder() {

  let b = document.getElementById("broilersQty").value || 0;
  let l = document.getElementById("layersQty").value || 0;
  let k = document.getElementById("kienyejiQty").value || 0;
  let location = document.getElementById("location").value;

  let total =
    (b * prices.broilers) +
    (l * prices.layers) +
    (k * prices.kienyeji);

  let message = "🐣 NEW CHICK ORDER%0A%0A";

  if (b > 0) message += "Broilers: " + b + "%0A";
  if (l > 0) message += "Layers: " + l + "%0A";
  if (k > 0) message += "Kienyeji: " + k + "%0A";

  message += "%0ATotal: KES " + total + "%0A";

  if (location) {
    message += "Location: " + location + "%0A";
  }

  message += "%0APlease confirm availability.";

  let phone = "254115652612";

  window.open("https://wa.me/" + phone + "?text=" + message, "_blank");
}