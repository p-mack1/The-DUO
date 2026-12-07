const objects = [
    { name: "Invisible Umbrella", location: "Bus Station", days: 12 },
    { name: "Talking Toaster", location: "Library", days: 35 },
    { name: "Broken Time Machine", location: "Cafeteria", days: 3 }
];

const inventory = document.getElementById("inventory");

objects.forEach((object, index) => {
    const item = document.createElement("div");
    item.textContent = `${index + 1}. ${objects[index]}`;
    inventory.appendChild(item);
});

for (let i = 0; i < objects.length; i += 2) {
    console.log(objects[i].name);
}