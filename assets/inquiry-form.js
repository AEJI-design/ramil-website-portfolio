(() => {
  const form = document.querySelector("#inquiry-form");
  if (!form) return;

  const status = document.querySelector("#form-status");
  const submit = form.querySelector('button[type="submit"]');
  const endpoint = form.getAttribute("action");

  function showStatus(message, state) {
    status.textContent = message;
    status.dataset.state = state;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.reportValidity()) {
      showStatus("Please check the required fields and enter a valid email address.", "error");
      return;
    }

    if (form.elements.namedItem("_gotcha").value) return;

    if (!endpoint || endpoint.includes("YOUR_FORM_ID")) {
      showStatus("This form is not connected yet. The site owner must create a Formspree form and replace YOUR_FORM_ID with its endpoint ID before messages can be delivered.", "error");
      return;
    }

    submit.disabled = true;
    showStatus("Sending your inquiry…", "pending");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        const providerMessage = Array.isArray(result.errors)
          ? result.errors.map((item) => item.message).filter(Boolean).join(" ")
          : "";
        throw new Error(providerMessage || "We couldn’t send your inquiry. Please try again later.");
      }

      form.reset();
      showStatus("Thank you. Your inquiry was sent successfully.", "success");
    } catch (error) {
      showStatus(error.message || "A connection error stopped the inquiry from sending. Please try again.", "error");
    } finally {
      submit.disabled = false;
    }
  });
})();
