const STEPS = [
  { title: "Account", description: "Create your account to get started." },
  { title: "Details", description: "Add your personal and profile details." },
  { title: "Complete", description: "You're all set. Your setup is complete!" }
];

const currentSteps = { basic: 0, premium: 0 };

function renderStepper(name) {
  const root = document.querySelector(`[data-stepper="${name}"]`);
  const index = currentSteps[name];
  const steps = [...root.querySelectorAll(".step")];
  const fill = root.querySelector(".track-fill");
  const card = root.closest(".stepper-card");
  const title = card.querySelector(".content-title");
  const description = card.querySelector(".content-description");

  steps.forEach((step, i) => {
    step.classList.toggle("active", i === index);
    step.classList.toggle("completed", i < index);
    step.setAttribute("aria-current", i === index ? "step" : "false");
  });
  fill.style.width = `${index * 50}%`;
  title.textContent = STEPS[index].title;
  description.textContent = STEPS[index].description;

  card.querySelector('[data-action="prev"]').disabled = index === 0;
  const next = card.querySelector('[data-action="next"]');
  next.disabled = index === STEPS.length - 1;
  next.textContent = index === STEPS.length - 1 ? "Completed" :
    (name === "premium" ? "Next step" : "Next");
}

function move(name, amount) {
  currentSteps[name] = Math.max(0, Math.min(STEPS.length - 1, currentSteps[name] + amount));
  renderStepper(name);
}

document.querySelectorAll(".stepper").forEach(root => {
  const name = root.dataset.stepper;
  root.querySelectorAll(".step").forEach(button => {
    button.addEventListener("click", () => {
      const requested = Number(button.dataset.index);
      // Users can revisit completed steps or advance only one step at a time.
      if (requested <= currentSteps[name] || requested === currentSteps[name] + 1) {
        currentSteps[name] = requested;
        renderStepper(name);
      }
    });
  });
});

document.querySelectorAll("[data-action]").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.target;
    move(name, button.dataset.action === "next" ? 1 : -1);
  });
});

renderStepper("basic");
renderStepper("premium");
