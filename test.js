import {
  newNote,
  getAllNotes,
  removeAllNotes,
} from "./src/notes.js";

await newNote("Study Node");
await newNote("Buy milk");

console.log("Before removeAllNotes:");
console.log(await getAllNotes());

await removeAllNotes();

console.log("After removeAllNotes:");
console.log(await getAllNotes());