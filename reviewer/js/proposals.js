document.addEventListener("DOMContentLoaded", () => {
  const proposalsList = document.getElementById("proposalsList");

  //  1 Fetch assigned proposals from backend
  fetch("http://localhost:5000/api/reviewer/proposals", {
    credentials: "include"
  })
    .then(response => response.json())
    .then(data => {
      proposalsList.innerHTML = "";

      if (data.length === 0) {
        proposalsList.innerHTML = "<p>No assigned proposals.</p>";
        return;
      }

      data.forEach(proposal => {
        const card = document.createElement("div");
        card.className = "bg-white rad-10 p-20";

        card.innerHTML = `
          <h3 class="mt-0">${proposal.title}</h3>
          <p class="c-grey">${proposal.description}</p>

          <div class="between-flex mt-15">
            <span class="btn-shape bg-orange c-white fs-13">
              Assigned
            </span>
            <button 
              class="btn-shape bg-blue c-white start-eval-btn"
              data-id="${proposal._id}">
              Start Evaluation
            </button>
          </div>
        `;

        proposalsList.appendChild(card);
      });

      // 2 Handle Start Evaluation click
      document.querySelectorAll(".start-eval-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const proposalId = btn.dataset.id;
          window.location.href = `evaluation.html?id=${proposalId}`;
        });
      });
    })
    .catch(error => {
      console.error("Error loading proposals:", error);
      proposalsList.innerHTML = "<p>Error loading proposals.</p>";
    });
});
