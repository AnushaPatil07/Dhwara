/* ===============================
   DATA
=================================*/

const projectsData = [
    {id:"mumbai", city:"mumbai", title:"Mumbai Tower", image:"https://images.unsplash.com/photo-1581093588401-22d5c7e6c1f4", rating:4.8},
    {id:"delhi", city:"delhi", title:"Delhi Hub", image:"https://images.unsplash.com/photo-1503387762-592deb58ef4e", rating:4.6},
    {id:"bangalore", city:"bangalore", title:"Tech Park", image:"https://images.unsplash.com/photo-1492724441997-5dc865305da7", rating:4.7},
    {id:"hyderabad", city:"hyderabad", title:"Hyderabad Heights", image:"https://images.unsplash.com/photo-1486406146926-c627a92ad1ab", rating:4.9},
    {id:"chennai", city:"chennai", title:"Chennai Mall", image:"https://images.unsplash.com/photo-1460317442991-0ec209397118", rating:4.5},
    {id:"pune", city:"pune", title:"Pune Residency", image:"https://images.unsplash.com/photo-1431578500526-4d9613015464", rating:4.7},
    {id:"kolkata", city:"kolkata", title:"Kolkata Square", image:"https://images.unsplash.com/photo-1479839672679-a46483c0e7c8", rating:4.6},
    {id:"ahmedabad", city:"ahmedabad", title:"Ahmedabad Plaza", image:"https://images.unsplash.com/photo-1505842465776-3d90f616310d", rating:4.8}
];

const professionalsData = [
    {id:"arjun", city:"mumbai", name:"Arjun Sharma", role:"Civil Engineer", image:"https://randomuser.me/api/portraits/men/32.jpg", rating:4.8},
    {id:"neha", city:"delhi", name:"Neha Kapoor", role:"Architect", image:"https://randomuser.me/api/portraits/women/44.jpg", rating:4.6},
    {id:"rahul", city:"bangalore", name:"Rahul Verma", role:"Contractor", image:"https://randomuser.me/api/portraits/men/55.jpg", rating:4.7},
    {id:"meera", city:"hyderabad", name:"Meera Singh", role:"Structural Engineer", image:"https://randomuser.me/api/portraits/women/68.jpg", rating:4.9},
    {id:"vikram", city:"chennai", name:"Vikram Patel", role:"Project Manager", image:"https://randomuser.me/api/portraits/men/71.jpg", rating:4.5},
    {id:"ananya", city:"pune", name:"Ananya Rao", role:"Architect", image:"https://randomuser.me/api/portraits/women/75.jpg", rating:4.7},
    {id:"rohit", city:"kolkata", name:"Rohit Mehta", role:"Civil Engineer", image:"https://randomuser.me/api/portraits/men/88.jpg", rating:4.6},
    {id:"isha", city:"ahmedabad", name:"Isha Malhotra", role:"Interior Architect", image:"https://randomuser.me/api/portraits/women/85.jpg", rating:4.8}
];

/* ===============================
   PAGINATION SETTINGS
=================================*/

let projectLimit = 4;
let professionalLimit = 4;

/* ===============================
   RENDER FUNCTIONS
=================================*/

function renderProjects(filter="all"){
    const container = document.getElementById("projectContainer");
    if(!container) return;
    container.innerHTML = "";

    projectsData
        .filter(p => filter==="all" || p.city===filter)
        .slice(0, projectLimit)
        .forEach(p=>{
            container.innerHTML += `
                <a href="project-details.html?id=${p.id}" class="small-card">
                    <img src="${p.image}">
                    <h4>${p.title}</h4>
                    <p>⭐ ${p.rating}</p>
                </a>
            `;
        });
}

function renderProfessionals(filter="all"){
    const container = document.getElementById("professionalContainer");
    if(!container) return;
    container.innerHTML = "";

    professionalsData
        .filter(p => filter==="all" || p.city===filter)
        .slice(0, professionalLimit)
        .forEach(p=>{
            container.innerHTML += `
                <a href="professional-details.html?id=${p.id}" class="small-card">
                    <img src="${p.image}">
                    <h4>${p.name} <span class="badge">✔</span></h4>
                    <p>${p.role}</p>
                    <p>⭐ ${p.rating}</p>
                </a>
            `;
        });
}

/* ===============================
   INIT
=================================*/

renderProjects();
renderProfessionals();

/* ===============================
   FILTER EVENTS
=================================*/

document.getElementById("projectFilter")?.addEventListener("change", e=>{
    projectLimit=4;
    renderProjects(e.target.value);
});

document.getElementById("professionalFilter")?.addEventListener("change", e=>{
    professionalLimit=4;
    renderProfessionals(e.target.value);
});

/* ===============================
   LOAD MORE
=================================*/

document.getElementById("loadMoreProjects")?.addEventListener("click", ()=>{
    projectLimit += 4;
    renderProjects();
});

document.getElementById("loadMoreProfessionals")?.addEventListener("click", ()=>{
    professionalLimit += 4;
    renderProfessionals();
});
