const toast = document.getElementById("toast");
let toastTimer;
function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

document.querySelectorAll(".subscribe").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const email = form.querySelector('input[type="email"]');
    const status = form.querySelector(".form-status");
    status.classList.remove("error");
    status.textContent = "";
    if (!email.checkValidity()) {
      email.reportValidity();
      return;
    }
    const consent = form.querySelector('input[type="checkbox"]');
    if (consent && !consent.checked) {
      status.textContent = "Please agree to the Privacy Policy and Terms.";
      status.classList.add("error");
      consent.focus();
      return;
    }
    status.textContent = "Thanks for subscribing!";
    notify("Subscription form validated (demo only).");
    form.reset();
  });
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const target = link.getAttribute("href");
    if (target === "#") {
      event.preventDefault();
      notify("Connect this logo or social link to your destination.");
      return;
    }
    // The sample includes footer navigation labels, not the destination pages.
    if (!document.getElementById(target.slice(1))) {
      event.preventDefault();
      notify(`Add the ${target.slice(1)} page or section URL to this link.`);
    }
  });
});
