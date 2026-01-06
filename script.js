function analyze() {
  let score = Math.floor(Math.random() * 40) + 60;
  document.getElementById("score").innerText = score + "%";

  const tips = [
    "Use more action verbs",
    "Add relevant technical skills",
    "Keep resume under 1 page",
    "Avoid images and graphics",
    "Use standard headings"
  ];

  const list = document.getElementById("tips");
  list.innerHTML = "";

  tips.slice(0, Math.floor(Math.random() * tips.length) + 1)
      .forEach(t => {
        const li = document.createElement("li");
        li.innerText = t;
        list.appendChild(li);
      });
}
