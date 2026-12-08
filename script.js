const objects = [
    { name: "Invisible Umbrella", location: "Bus Station", days: 12 },
    { name: "Talking Toaster", location: "Library", days: 35 },
    { name: "Broken Time Machine", location: "Cafeteria", days: 3 },
    { name: "Glass Compass", location: "Laboratory", days: 6 },
    { name: "Ancient Key", location: "Museum", days: 32 },
    { name: "Cow Bell", location: "Cabin", days: 9 },
    { name: "Phantom Kazoo", location: "Abandoned Bowling Alley", days: 23 }
];

const inventory = document.getElementById("inventory");
 
for (let i = 0; i < objects.length; i++) {
    let status = "Available";
    let statusClass = "available";
    if (objects[i].days > 30) {
        status = "Overdue";
        statusClass = "overdue";
    }


    inventory.innerHTML += `
        <article class="card">
            <h2>${objects[i].name}</h2>
            <p>Found at: ${objects[i].location}</p>
            <p>Days: ${objects[i].days}</p>
            <p class="${statusClass}">${status}</p>
        </article>
    `;
}