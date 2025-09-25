import { db } from "./FirebaseConfig.js";
import {
  collection,
  addDoc,
  getDocs,
} from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

const openBtn = document.querySelector(".common-action-btn");
const closeBtn = document.querySelector(".close-btn");
const popupForm = document.querySelector(".add-project-form");

popupForm.style.display = "none";

openBtn.addEventListener("click", () => {
  popupForm.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  popupForm.style.display = "none";
});

popupForm.addEventListener("click", (e) => {
  if (e.target === popupForm) popupForm.style.display = "none";
});

async function createProject() {
  const projectData = {
    projectName: document.getElementById("project-name").value,
    projectCode: document.getElementById("project-id").value,
    clientOrganization: document.getElementById("client-organization").value,
    projectType: document.getElementById("project-type").value,
    location: document.getElementById("project-location").value,
    description: document.getElementById("project-description").value,
    startDate: document.getElementById("start-date").value,
    expectedEndDate: document.getElementById("end-date").value,
    duration: document.getElementById("project-duration").value,
    estimatedBudget: document.getElementById("estimated-budget").value,
    paymentTerms: document.getElementById("payment-terms-conditions").value,
    projectManager: document.getElementById("project-manager").value,
    siteEngineer: document.getElementById("site-engineer").value,
    contractorWorker: document.getElementById("contractor").value,
    priorityLevel: document.getElementById("priority-level").value,
    notes: document.getElementById("notes-special-instruction").value,
  };

  try {
    const docRef = await addDoc(
      collection(db, "project_database"),
      projectData
    );
    console.log("project added with ID: ", docRef.id);
    alert("project details added successfully!");
    popupForm.style.display = "none";
  } catch (e) {
    console.error("Error adding project: ", e);
    alert("Error adding project details. Check console.");
  }
}

window.createProject = createProject;

const AllProjects = [];

async function renderingProjects() {
  try {
    const querySnapshot = await getDocs(collection(db, "project_database"));
    const project = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    AllProjects.push(...project);
    dsiplayingAllProjects();
  } catch {
    (error) => {
      console.log("something went wrong", error);
    };
  }
}

window.onload = () => {
  renderingProjects();
};

function getInitials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

function dsiplayingAllProjects() {
  const renderingData = AllProjects.map((data) => {
    let priorityClass = "";
    if (data.priorityLevel === "High") {
      priorityClass = "priority-high";
    } else if (data.priorityLevel === "Medium") {
      priorityClass = "priority-medium";
    } else {
      priorityClass = "priority-low";
    }

    return `
   <div class="data-parent-div">
  <div class="first-section">
    <div>
      <div class="name-and-priority">
        <p class="project-name">${data.projectName}</p>
        <p class="${priorityClass}">${data.priorityLevel}</p>
      </div>
      <div class="code-and-type">
        <p>${data.projectCode}</p>
        <p>.</p>
        <p class="project-type">${data.projectType}</p>
      </div>
    </div>
    <div>
      <p class="project-budget">${data.estimatedBudget}</p>
      <p class="budget-label">Estimate Budget</p>
    </div>
  </div>

  <div class="major-details-div">
    <div>
      <p class="major-details-data">${data.location}</p>
      <p class="major-details-label">Project Location</p>
    </div>
    <div>
      <p class="major-details-data">${data.clientOrganization}</p>
      <p class="major-details-label">Client</p>
    </div>
    <div>
      <p class="major-details-data">${data.duration}</p>
      <p class="major-details-label">Duration</p>
    </div>
    <div>
      <p class="major-details-data">${data.paymentTerms}</p>
      <p class="major-details-label">Payment Terms and Condition</p>
    </div>
  </div>

  <div class="project-desc-div">
    <p class="project-desc-label">Project Description</p>
    <p>${data.description}</p>
  </div>

  <div class="project-team-parent-div">
    <p class="project-team-header">Project Team</p>
    <div class="project-team-members">
      <div class="project-team-members-div">
        <p class="project-team-logo">${getInitials(data.projectManager)}</p>
        <div>
          <p class="project-team-data">${data.projectManager}</p>
          <p>Project Manageer</p>
        </div>
      </div>

      <div class="project-team-members-div">
        <p class="project-team-logo">${getInitials(data.siteEngineer)}</p>
        <div>
          <p class="project-team-data">${data.siteEngineer}</p>
          <p>Site Engineer</p>
        </div>
      </div>

      <div class="project-team-members-div">
        <p class="project-team-logo">${getInitials(data.contractorWorker)}</p>
        <div>
          <p class="project-team-data">${data.contractorWorker}</p>
          <p>Contractor / Worker</p>
        </div>
      </div>
    </div>
  </div>
</div>
  `;
  });

  document.getElementById("project-card-display").innerHTML =
    renderingData.join(" ");
}
