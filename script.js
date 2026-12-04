const objects = [
    "Invisible Umbrella",
    "Left-Footed Shoe",
    "Talking Toaster",
    "Broken Time Machine",
    "Ceiling Fridge"
    
];

const inventory = document.getElementById("inventory");

objects.forEach((object, index) => {
    const item = document.createElement("div");
    item.textContent = `${index + 1}. ${objects[index]}`;
    inventory.appendChild(item);
});

console.log(objects[0]);
console.log(objects[2]);
console.log(objects.length);