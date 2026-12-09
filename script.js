const objects = [
    { name: "Invisible Umbrella", location: "Bus Station", days: 12, category: "Accessory" },
    { name: "Talking Toaster", location: "Library", days: 35, category: "Kitchen" },
    { name: "Broken Time Machine", location: "Cafeteria", days: 3, category: "Technology" },
    { name: "Glass Compass", location: "Laboratory", days: 6, category: "Navigation" },
    { name: "Ancient Key", location: "Museum", days: 32, category: "Artifact" },
    { name: "Cow Bell", location: "Cabin", days: 9, category: "Instrument" },
    { name: "Phantom Kazoo", location: "Abandoned Bowling Alley", days: 23, category: "Instrument" }
];

const inventory = document.getElementById("inventory");
let overdueCount = 0;
 
for (let i = 0; i < objects.length; i++) {
    let status = "Available";
    let statusClass = "available";
    if (objects[i].days > 30) {
        status = "Overdue";
        statusClass = "overdue";
        overdueCount++;
    }


    inventory.innerHTML += `
        <article class="card">
            <h2>${objects[i].name}</h2>
            <p>Category: ${objects[i].category}</p>
            <p>Found at: ${objects[i].location}</p>
            <p>Days: ${objects[i].days}</p>
            <p class="${statusClass}">${status}</p>
        </article>
    `;
}

document.getElementById("summary").textContent =
`Total items: ${objects.length} | Overdue: ${overdueCount} `;