const openBtn = document.querySelector(".add-work-btn");
const closeBtn = document.querySelector(".close-btn");
const AddWorkForm = document.querySelector(".add-daily-work-form-parent-div");

AddWorkForm.style.display = "none";

openBtn.addEventListener("click", () => {
  AddWorkForm.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  AddWorkForm.style.display = "none";
});

AddWorkForm.addEventListener("click", (e) => {
  if (e.target === AddWorkForm) AddWorkForm.style.display = "none";
});

const projectList = [
  { project: "Metro Rail Expansion" },
  { project: "Residential Complex" },
  { project: "Industrial Warehouse" },
  { project: "Corporate Office Tower" },
  { project: "City Park Renovation" },
];

const mappingList = projectList
  .map(
    (project) => `
    <option>${project.project}</option>`
  )
  .join("");
document.getElementById("project-list").innerHTML = mappingList;

const dummyWorkUpdates = [
  {
    date: "2025-09-10",
    project: "Metro Rail Expansion",
    workCompleted: "Completed foundation concrete pouring for Section A",
    materialUsed: "50 cement bags, 2 tons steel, 300 bricks",
    manpower: "12 workers",
    workPending: "Start column reinforcement work tomorrow",
  },
  {
    date: "2025-09-11",
    project: "Residential Complex",
    workCompleted: "Finished plastering for Block B - 2nd floor",
    materialUsed: "20 cement bags, 15 sand loads",
    manpower: "8 workers",
    workPending: "Painting preparation for 1st floor",
  },
  {
    date: "2025-09-12",
    project: "Industrial Warehouse",
    workCompleted: "Installed roofing sheets on the west side",
    materialUsed: "500 sq.m metal sheets, 200 bolts",
    manpower: "10 workers",
    workPending: "Roofing completion on east side",
  },
  {
    date: "2025-09-13",
    project: "Corporate Office Tower",
    workCompleted: "Completed electrical wiring for 3rd floor",
    materialUsed: "300m copper wire, 50 switchboards",
    manpower: "6 workers",
    workPending: "Install lighting fixtures",
  },
  {
    date: "2025-09-14",
    project: "City Park Renovation",
    workCompleted: "Laid pathway tiles for north entrance",
    materialUsed: "200 tiles, 5 bags cement",
    manpower: "7 workers",
    workPending: "Continue tiling towards east entrance",
  },
  {
    date: "2025-09-15",
    project: "Metro Rail Expansion",
    workCompleted: "Completed tunnel ventilation duct installation",
    materialUsed: "50 duct sections, 30 clamps",
    manpower: "9 workers",
    workPending: "Install fans next week",
  },
  {
    date: "2025-09-16",
    project: "Residential Complex",
    workCompleted: "Installed plumbing lines in Block A - 1st floor",
    materialUsed: "20 PVC pipes, 10 water valves",
    manpower: "5 workers",
    workPending: "Pressure test pipes tomorrow",
  },
  {
    date: "2025-09-17",
    project: "Industrial Warehouse",
    workCompleted: "Completed flooring concrete work",
    materialUsed: "70 cement bags, 5 tons aggregate",
    manpower: "15 workers",
    workPending: "Polish floor surface after curing",
  },
  {
    date: "2025-09-18",
    project: "Corporate Office Tower",
    workCompleted: "Installed glass windows on 5th floor",
    materialUsed: "50 glass panels, 20 aluminum frames",
    manpower: "6 workers",
    workPending: "Sealant work for window frames",
  },
  {
    date: "2025-09-19",
    project: "City Park Renovation",
    workCompleted: "Planted 50 decorative trees along pathway",
    materialUsed: "50 saplings, 10 bags compost",
    manpower: "8 workers",
    workPending: "Set up irrigation system",
  },
];

const workUpdateData = dummyWorkUpdates
  .map(
    (work) =>
      `<div class="data-card-container">
  <div class="name-date-div">
  <p class="project-name">${work.project}</p>
  <p>${work.date}</p>
  </div>

  <div>
  <p class="content-data">${work.workCompleted}</p>
    <p class="content-label">Work Completed</p>
  </div>

  <div class="material-manPower-div">
    <div>
    <p class="content-data">${work.materialUsed}</p>
      <p class="content-label">Material Used</p>
    </div>

    <div>
    <p class="content-data">${work.manpower}</p>
      <p class="content-label">Man Power</p>
    </div>
  </div>

  <div>
  <p class="content-data">${work.workPending}</p>
    <p class="content-label">Work Pending</p>
  </div>
</div>`
  )
  .join("");

document.getElementById("work-update-card-sub-container").innerHTML =
  workUpdateData;
