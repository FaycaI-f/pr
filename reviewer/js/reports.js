

const tableBody = document.querySelector("tbody");

// Fetch evaluation reports
async function loadReports() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/reviewer/reports",
      {
        credentials: "include",
      }
    );

    if (!response.ok) {
      throw new Error("Failed to load reports");
    }

    const reports = await response.json();

    // Clear fake/static rows
    tableBody.innerHTML = "";

    // If no reports
    if (reports.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="5" class="txt-c c-grey">
            No evaluation reports submitted yet.
          </td>
        </tr>
      `;
      return;
    }

    // Render reports
    reports.forEach((report) => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${report.proposalTitle}</td>
        <td>${new Date(report.createdAt).toLocaleDateString()}</td>
        <td>${report.finalScore} / 5</td>
        <td>
          <span class="label btn-shape bg-green c-white">
            Sent to Admin
          </span>
        </td>
        <td>
          <a href="report-view.html?reportId=${report._id}" 
             class="btn-shape bg-blue c-white fs-13">
             View
          </a>
        </td>
      `;

      tableBody.appendChild(row);
    });
  } catch (error) {
    alert(error.message);
  }
}

// Init
loadReports();
