document.addEventListener("DOMContentLoaded", () => {
  const forms = [
    { id: "rentForm", alertId: "rentAlert" },
    { id: "customForm", alertId: "customAlert" },
    { id: "reachForm", alertId: "reachAlert" },
    { id: "circuitForm-day", alertId: "circuitAlert-day" },
    { id: "circuitForm-south", alertId: "circuitAlert-south" },
    { id: "circuitForm-desert", alertId: "circuitAlert-desert" },
    { id: "circuitForm-cultural", alertId: "circuitAlert-cultural" },
    { id: "circuitForm-nature", alertId: "circuitAlert-nature" },
    { id: "circuitForm-custom", alertId: "circuitAlert-custom" },
  ];

  forms.forEach(({ id, alertId }) => {
    const form = document.getElementById(id);
    const alert = document.getElementById(alertId);

    if (!form || !alert) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      alert.classList.add("visible");
    });
  });
});


