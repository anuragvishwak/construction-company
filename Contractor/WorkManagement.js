import { db } from "../FirebaseConfig.js";
import {
  collection,
  addDoc,
  getDocs,
} from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

const popupForm = document.querySelector(".add-worker-form");
const openBtn = document.querySelector(".common-action-btn");
const closeBtn = document.querySelector(".close-btn");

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

const AllWorkers = [];
console.log("rendering gobal array", AllWorkers);

async function DisplayingValues() {
  const workers = {
    workerName: document.getElementById("worker-name").value,
    workerId: document.getElementById("worker-id").value,
    dob: document.getElementById("date-of-birth").value,
    age: document.getElementById("age").value,
    gender: document.getElementById("gender").value,
    contact: document.getElementById("contact-no").value,
    address: document.getElementById("address").value,

    skill: document.getElementById("skill").value,
    skillLevel: document.getElementById("skill-level").value,
    primaryWorkTrade: document.getElementById("primary-work-trade").value,
    experience: document.getElementById("work-experience").value,
    dailyWage: document.getElementById("daily-wage").value,
    shiftPreference: document.getElementById("shift-preference").value,

    contractor: document.getElementById("contractor-name").value,
    currentDeployment: document.getElementById("current-deployment").value,
    deploymentStatus: document.getElementById("deployment-status").value,

    governmentIdType: document.getElementById("government-id-type").value,
    governmentIdNumber: document.getElementById("government-id-number").value,
    insuranceStatus: document.getElementById("medical-fitness-certificate")
      .value,
    medicalFitness: "Yes",

    emergencyContactPerson: document.getElementById("emergency-contact-person")
      .value,
    emergencyContactNumber: document.getElementById("emergency-contact-number")
      .value,
    bankAccountOrUpi: document.getElementById("bank-upi").value,
  };

  try {
    const docRef = await addDoc(collection(db, "worker_database"), workers);
    console.log("Worker added with ID: ", docRef.id);
    alert("Worker details added successfully!");
    renderingWorkers();
    popupForm.style.display = "none";
  } catch (e) {
    console.error("Error adding worker: ", e);
    alert("Error adding worker details. Check console.");
  }
}

window.DisplayingValues = DisplayingValues;

async function renderingWorkers() {
  try {
    const querySnapshot = await getDocs(collection(db, "worker_database"));
    const worker = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    AllWorkers.push(...worker);
    DisplayingWorkers();
  } catch {
    (error) => {
      console.log("something went wrong", error);
    };
  }
}

window.onload = () => {
  renderingWorkers();
};

function getInitials(fullName) {
  if (!fullName) return "";
  const words = fullName.trim().split(" ");
  return words
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

function DisplayingWorkers() {
  const dataDisplay = AllWorkers.map((worker) => {
    const activeStatus =
      worker.insuranceStatus === "Active" ? "status-active" : "status-inactive";
    return `
 <div class="card-data-parent-div">
  <div class="first-block-parent-div">
    <div class="initials-name-workerId">
      <p class="name-initials">${getInitials(worker.workerName)}</p>
      <div class="name-workerId">
        <p class="worker-name">${worker.workerName}</p>
        <p class="worker-id">${worker.workerId}</p>
      </div>
    </div>

    <div class="deployment-skill-div">
      <p class="skill-level">${worker.skillLevel}</p>
      <p class="deployment-status">${worker.deploymentStatus}</p>
    </div>
  </div>

  <div class="major-info-div">
    <div class="personal-work-parent-container">
      <div>
        <p class="additional-info-header">Personal Information</p>

        <div class="inner-parent-div">
          <div>
            <p class="main-data">${worker.age} Years, ${worker.gender}</p>
            <p class="main-details-label">Age & Gender</p>
          </div>

          <div>
            <p class="main-data">${worker.dob}</p>
            <p class="main-details-label">Date of Birth</p>
          </div>

          <div>
            <p class="main-data">${worker.contact}</p>
            <p class="main-details-label">Phone Number</p>
          </div>
        </div>
        <div style="margin-top: 10px">
          <p class="main-data">${worker.address}</p>
          <p class="main-details-label">Address</p>
        </div>
      </div>

      <div style="margin-top: 15px; margin-bottom: 15px">
        <p class="additional-info-header">Work Information</p>
        <div class="inner-parent-div">
          <div>
            <p class="main-data">${worker.skill}</p>
            <p class="main-details-label">Primary Skill</p>
          </div>

          <div>
            <p class="main-data">${worker.primaryWorkTrade}</p>
            <p class="main-details-label">Primary Work Trade</p>
          </div>

          <div>
            <p class="main-data">${worker.experience}</p>
            <p class="main-details-label">Work Experience</p>
          </div>

          <div>
            <p class="main-data">${worker.dailyWage}/-</p>
            <p class="main-details-label">Daily Wage</p>
          </div>

          <div>
            <p class="main-data">${worker.shiftPreference}</p>
            <p class="main-details-label">Shift Preference</p>
          </div>
        </div>
      </div>

      <div>
        <p class="additional-info-header">Deployment & Safety Information</p>
        <div class="inner-parent-div">
          <div>
            <p class="main-data">${worker.contractor}</p>
            <p class="main-details-label">Contractor</p>
          </div>

          <div>
            <p class="main-data">${worker.currentDeployment}</p>
            <p class="main-details-label">Current Project</p>
          </div>

          <div>
            <p class="main-data">${worker.governmentIdType}</p>
            <p class="main-details-label">Government ID Proof</p>
          </div>

          <div>
            <p class="main-data">${worker.governmentIdNumber}</p>
            <p class="main-details-label">Government ID Number</p>
          </div>

          <div>
            <p class="${activeStatus}">${worker.insuranceStatus}</p>
            <p class="main-details-label">Insurance Status</p>
          </div>

          <div>
            <p class="main-data">${worker.medicalFitness}</p>
            <p class="main-details-label">Medical Fitness</p>
          </div>
        </div>
      </div>
    </div>

    <hr class="division-line"/>

    <div>
      <div class="emergency-upi-parent-container">
        <div class="emergency-contact-container">
          <p class="emergency-contact-data">${worker.emergencyContactNumber}</p>
          <p>Emergency Contact Number</p>
        </div>
        <div class="upi-container">
          <p class="upi-data">${worker.bankAccountOrUpi}</p>
          <p class="emergency-contact-label">Bank Account / UPI</p>
        </div>
      </div>
    </div>
  </div>
</div>
    `;
  }).join("");

  document.getElementById("data-display-div").innerHTML = dataDisplay;
}
