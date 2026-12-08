const objects = [
    { name: "Invisible Umbrella", location: "Bus Station", days: 12 },
    { name: "Talking Toaster", location: "Library", days: 35 },
    { name: "Broken Time Machine", location: "Cafeteria", days: 3 },
    { name: "Glass Compass", location: "Attic", days: 6 },
    { name: "AncientKey", location: "Sock Drawer", days: 32 },
    { name: "Cow Bell", location: "Cabin", days: 9 }
];
 
for (let i = 0; i < objects.length; i++) {
    console.log(objects[i].name, objects[i].days);
}