const userData = [
  {
    id: "EMP001",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@example.com",
    phone: "+91 9876543210",
    role: "Project Manager",
    department: "Management",
    dateOfJoining: "2020-05-12",
    status: "Active",
    address: "B-12, Sector 14, Gurgaon, Haryana",
    accessLevel: "Admin",
  },
  {
    id: "EMP002",
    name: "Anita Sharma",
    email: "anita.sharma@example.com",
    phone: "+91 9876501234",
    role: "Civil Engineer",
    department: "Engineering",
    dateOfJoining: "2021-01-22",
    status: "Active",
    address: "Flat 303, Green Park, Delhi",
    accessLevel: "Editor",
  },
  {
    id: "EMP003",
    name: "Mohit Verma",
    email: "mohit.verma@example.com",
    phone: "+91 9823456789",
    role: "Site Supervisor",
    department: "Field Operations",
    dateOfJoining: "2019-09-18",
    status: "Inactive",
    address: "House 45, Krishna Nagar, Lucknow",
    accessLevel: "Viewer",
  },
  {
    id: "EMP004",
    name: "Priya Nair",
    email: "priya.nair@example.com",
    phone: "+91 9811122233",
    role: "Architect",
    department: "Design",
    dateOfJoining: "2022-04-05",
    status: "Active",
    address: "Tower 9, Marine Drive, Kochi",
    accessLevel: "Editor",
  },
  {
    id: "EMP005",
    name: "Amit Patel",
    email: "amit.patel@example.com",
    phone: "+91 9856742310",
    role: "Safety Officer",
    department: "Compliance",
    dateOfJoining: "2018-07-09",
    status: "Active",
    address: "Plot 12, Maninagar, Ahmedabad",
    accessLevel: "Viewer",
  },
  {
    id: "EMP006",
    name: "Simran Kaur",
    email: "simran.kaur@example.com",
    phone: "+91 9801234567",
    role: "Accountant",
    department: "Finance",
    dateOfJoining: "2021-11-10",
    status: "Active",
    address: "Apartment 18, Phase 5, Mohali, Punjab",
    accessLevel: "Editor",
  },
  {
    id: "EMP007",
    name: "Vikram Singh",
    email: "vikram.singh@example.com",
    phone: "+91 9834567890",
    role: "Procurement Officer",
    department: "Purchasing",
    dateOfJoining: "2020-02-17",
    status: "Active",
    address: "Villa 7, Rajendra Nagar, Hyderabad",
    accessLevel: "Editor",
  },
  {
    id: "EMP008",
    name: "Neha Gupta",
    email: "neha.gupta@example.com",
    phone: "+91 9798123456",
    role: "HR Manager",
    department: "Human Resources",
    dateOfJoining: "2019-06-01",
    status: "Active",
    address: "Block C, Malviya Nagar, Jaipur",
    accessLevel: "Admin",
  },
  {
    id: "EMP009",
    name: "Rohit Yadav",
    email: "rohit.yadav@example.com",
    phone: "+91 9765432109",
    role: "Mechanical Engineer",
    department: "Engineering",
    dateOfJoining: "2022-08-14",
    status: "Active",
    address: "Sector 21, Faridabad, Haryana",
    accessLevel: "Viewer",
  },
  {
    id: "EMP010",
    name: "Pooja Mehta",
    email: "pooja.mehta@example.com",
    phone: "+91 9755566778",
    role: "Quality Inspector",
    department: "Quality Assurance",
    dateOfJoining: "2023-01-25",
    status: "Active",
    address: "Lajpat Nagar, New Delhi",
    accessLevel: "Editor",
  },
];

function getInitials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

function renderUsers(data) {
  const renderingData = data
    .map(
      (user) =>
        `<div class="data-card-parent-div">
           <div class="name-heading">
            <p class="name-logo">${getInitials(user.name)}</p>
            <div>
              <p class="user-name">${user.name}</p>
              <p class="user-id">${user.id}</p>
            </div>
           </div>

           <div class="status-and-role">
            <p class="user-status">${user.status}</p>
            <p class="user-role">${user.role}</p>
           </div>

           <div class="additional-details-div">
            <div class="additional-parent-div">
              <p class="additional-data">${user.dateOfJoining}</p>
              <p>Joined</p>
            </div>

            <div class="additional-parent-div">
              <p class="additional-data">${user.department}</p>
              <p>Department</p>
            </div>
            <div class="additional-parent-div">
              <p class="additional-data">${user.phone}</p>
              <p>Phone</p>
            </div>
           </div>

           <div class="email-address-parent-div">
            <div class="email-div">
              <p class="additional-data">${user.email}</p>
              <p>Email</p>
            </div>

            <div class="custom-address additional-parent-div">
              <p class="additional-data">${user.address}</p>
              <p>Address</p>
            </div>
           </div>
        </div>`
    )
    .join("");

  document.getElementById("main-parent-content").innerHTML = renderingData;
}

function searchFiltering() {
  const searchBar = document.getElementById("search-input").value.trim().toLowerCase();

  const filteredData = userData.filter((user) => {
    if (!searchBar) return true; 
    return user.name.toLowerCase().includes(searchBar); 
  });

  renderUsers(filteredData);
}

renderUsers(userData);


