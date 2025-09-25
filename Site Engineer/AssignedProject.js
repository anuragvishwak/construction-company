const dummyData = [
  {
    projectName: "Metro Rail Expansion",
    projectCode: "MRX001",
    clientOrganization: "City Government",
    projectType: "Infrastructure",
    location: "Mumbai, India",
    description: "Expansion of metro rail lines to improve connectivity.",
    startDate: "2025-10-01",
    expectedEndDate: "2026-12-31",
    duration: "14 months",
    estimatedBudget: "INR 150,00,00,000",
    paymentTerms: "50% upfront, 25% mid-project, 25% on completion",
    projectManager: "Ravi Sharma",
    siteEngineer: "Ankit Kumar",
    contractorWorker: "ABC Constructions",
    priorityLevel: "High",
    notes: "Ensure safety protocols are strictly followed.",
  },
  {
    projectName: "Residential Complex",
    projectCode: "RES102",
    clientOrganization: "Sunshine Builders",
    projectType: "Residential",
    location: "Pune, India",
    description: "Construction of a 10-building residential complex.",
    startDate: "2025-08-15",
    expectedEndDate: "2026-08-14",
    duration: "12 months",
    estimatedBudget: "INR 50,00,00,000",
    paymentTerms: "30% upfront, 40% mid-way, 30% on handover",
    projectManager: "Meera Joshi",
    siteEngineer: "Siddharth Verma",
    contractorWorker: "XYZ Builders",
    priorityLevel: "Medium",
    notes: "Coordinate with local authorities for permits.",
  },
  {
    projectName: "Industrial Warehouse",
    projectCode: "IND205",
    clientOrganization: "LogiCorp Pvt Ltd",
    projectType: "Industrial",
    location: "Nashik, India",
    description: "Construction of a large-scale industrial warehouse.",
    startDate: "2025-09-01",
    expectedEndDate: "2026-03-01",
    duration: "6 months",
    estimatedBudget: "INR 25,00,00,000",
    paymentTerms: "40% upfront, 30% mid-project, 30% on completion",
    projectManager: "Amit Desai",
    siteEngineer: "Rohit Patil",
    contractorWorker: "BuildTech Solutions",
    priorityLevel: "High",
    notes: "Ensure fire safety measures are implemented.",
  },
  {
    projectName: "Corporate Office Tower",
    projectCode: "COR303",
    clientOrganization: "TechHub Inc.",
    projectType: "Commercial",
    location: "Bangalore, India",
    description: "Construction of a 20-story corporate office tower.",
    startDate: "2025-11-01",
    expectedEndDate: "2027-02-28",
    duration: "16 months",
    estimatedBudget: "INR 200,00,00,000",
    paymentTerms: "50% upfront, 30% mid-way, 20% on completion",
    projectManager: "Sonal Mehta",
    siteEngineer: "Vikram Singh",
    contractorWorker: "UrbanBuild Contractors",
    priorityLevel: "High",
    notes: "Focus on sustainable building materials.",
  },
  {
    projectName: "City Park Renovation",
    projectCode: "CNP401",
    clientOrganization: "Municipal Corporation",
    projectType: "Infrastructure",
    location: "Chennai, India",
    description:
      "Renovation of city park including playgrounds and walking tracks.",
    startDate: "2025-07-01",
    expectedEndDate: "2025-12-31",
    duration: "6 months",
    estimatedBudget: "INR 10,00,00,000",
    paymentTerms: "Full payment on completion",
    projectManager: "Neha Kapoor",
    siteEngineer: "Rajan Verma",
    contractorWorker: "GreenSpaces Ltd",
    priorityLevel: "Medium",
    notes: "Ensure minimum disruption to public areas.",
  },
  {
    projectName: "Luxury Hotel Construction",
    projectCode: "LUX502",
    clientOrganization: "StarStay Hotels",
    projectType: "Commercial",
    location: "Goa, India",
    description: "Construction of a 5-star luxury hotel near the beach.",
    startDate: "2025-08-10",
    expectedEndDate: "2026-12-31",
    duration: "16 months",
    estimatedBudget: "INR 120,00,00,000",
    paymentTerms: "40% upfront, 30% mid-way, 30% on completion",
    projectManager: "Rahul Bhatt",
    siteEngineer: "Ayesha Khan",
    contractorWorker: "Seaside Builders",
    priorityLevel: "High",
    notes: "Include eco-friendly construction practices.",
  },
  {
    projectName: "IT Park Expansion",
    projectCode: "ITP601",
    clientOrganization: "TechPark Pvt Ltd",
    projectType: "Commercial",
    location: "Hyderabad, India",
    description: "Expansion of existing IT park with two new buildings.",
    startDate: "2025-09-15",
    expectedEndDate: "2026-11-30",
    duration: "14 months",
    estimatedBudget: "INR 90,00,00,000",
    paymentTerms: "50% upfront, 25% mid-way, 25% on completion",
    projectManager: "Prakash Rao",
    siteEngineer: "Kiran Deshmukh",
    contractorWorker: "BuildWise Constructions",
    priorityLevel: "Medium",
    notes: "Ensure minimal disruption to current operations.",
  },
  {
    projectName: "Residential Township",
    projectCode: "RES701",
    clientOrganization: "GreenField Developers",
    projectType: "Residential",
    location: "Noida, India",
    description:
      "Construction of a gated residential township with 50 buildings.",
    startDate: "2025-10-01",
    expectedEndDate: "2027-03-31",
    duration: "18 months",
    estimatedBudget: "INR 300,00,00,000",
    paymentTerms: "30% upfront, 40% mid-way, 30% on completion",
    projectManager: "Vivek Sharma",
    siteEngineer: "Deepak Kumar",
    contractorWorker: "UrbanConstruct Pvt Ltd",
    priorityLevel: "High",
    notes: "Include parks and recreational areas.",
  },
  {
    projectName: "Bridge Repair Project",
    projectCode: "BRG802",
    clientOrganization: "Highway Authority",
    projectType: "Infrastructure",
    location: "Kolkata, India",
    description: "Repair and reinforcement of old city bridge.",
    startDate: "2025-06-01",
    expectedEndDate: "2025-12-01",
    duration: "6 months",
    estimatedBudget: "INR 15,00,00,000",
    paymentTerms: "Full payment on completion",
    projectManager: "Arjun Patel",
    siteEngineer: "Suman Reddy",
    contractorWorker: "SteelWorks Ltd",
    priorityLevel: "High",
    notes: "Ensure minimal traffic disruption.",
  },
  {
    projectName: "Shopping Mall Construction",
    projectCode: "SHP901",
    clientOrganization: "RetailCorp Pvt Ltd",
    projectType: "Commercial",
    location: "Ahmedabad, India",
    description: "Construction of a multi-level shopping mall.",
    startDate: "2025-11-01",
    expectedEndDate: "2027-01-31",
    duration: "15 months",
    estimatedBudget: "INR 180,00,00,000",
    paymentTerms: "40% upfront, 30% mid-way, 30% on completion",
    projectManager: "Ritika Mehra",
    siteEngineer: "Sanjay Gupta",
    contractorWorker: "UrbanBuild Contractors",
    priorityLevel: "Medium",
    notes: "Include ample parking space and food courts.",
  },
];

const renderingData = dummyData.map((data) => {
  let priorityClass = "";
  if (data.priorityLevel === "High") {
    priorityClass = "priority-high";
  } else if (data.priorityLevel === "Medium") {
    priorityClass = "priority-medium";
  } else {
    priorityClass = "priority-low";
  }

  function getInitials(name) {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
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
</div>
  `;
});

document.getElementById("assigned-project-content-div").innerHTML =
  renderingData.join(" ");
