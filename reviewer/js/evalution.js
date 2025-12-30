

// 1. Get proposalId from URL
const params = new URLSearchParams(window.location.search);
const proposalId = params.get("proposalId");

// DOM Elements
const titleEl = document.querySelector(".wrapper strong + p");
const descriptionEl = document.querySelectorAll(".wrapper .c-grey")[1];
const form = document.querySelector("form");

// 2. Redirect if no proposalId
if (!proposalId) {
  alert("No proposal selected");
  window.location.href = "proposals.html";
}

// 3. Fetch proposal details
async function loadProposal() {
  try {
    const response = await fetch(
      `http://localhost:5000/api/reviewer/proposals/${proposalId}`,
      {
        credentials: "include",
      }
    );

    if (!response.ok) {
      throw new Error("Unauthorized or proposal not found");
    }

    const proposal = await response.json();

    // Fill proposal info (read-only)
    document.querySelectorAll(".bg-white")[0].innerHTML = `
      <h2 class="mt-0 mb-10">Proposal Information</h2>
      <p class="c-grey fs-15 mb-20">Read-only proposal details</p>

      <div class="mb-10">
        <strong>Title:</strong>
        <p class="c-grey">${proposal.title}</p>
      </div>

      <div class="mb-10">
        <strong>Description:</strong>
        <p class="c-grey">${proposal.description}</p>
      </div>

      <div class="mb-10">
        <strong>Assigned By:</strong>
        <span class="c-grey">${proposal.assignedBy}</span>
      </div>

      <div>
        <strong>Submission Date:</strong>
        <span class="c-grey">${new Date(
          proposal.createdAt
        ).toLocaleDateString()}</span>
      </div>
    `;
  } catch (error) {
    alert(error.message);
    window.location.href = "proposals.html";
  }
}

// 4. Submit evaluation
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const selects = form.querySelectorAll("select");
  const comment = form.querySelector("textarea").value;

  const evaluationData = {
    originality: selects[0].value,
    feasibility: selects[1].value,
    clarity: selects[2].value,
    comment,
  };

  try {
    const response = await fetch(
      `http://localhost:5000/api/reviewer/evaluate/${proposalId}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(evaluationData),
      }
    );

    if (!response.ok) {
      throw new Error("Evaluation failed");
    }

    // Redirect to reports after success
    window.location.href = "reports.html";
  } catch (error) {
    alert(error.message);
  }
});

// Init
loadProposal();
