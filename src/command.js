import yargs from "yargs";
import { hideBin } from "yargs/helpers";

import {
  newNote,
  getAllNotes,
  findNotes,
  removeNote,
  removeAllNotes,
} from "./notes.js";

import { start } from "./server.js";



const listNotes = (notes) => {
  notes.forEach((note) => {
    const { id, content, tags } = note;

    console.log(`ID: ${id}`);
    console.log(`Tags: ${tags}`);
    console.log(`${content}\n`);
  });
};


yargs(hideBin(process.argv))

  .command(
    "new <note>",
    "Create a new note",

    (yargs) => {
      return yargs.option("tags", {
        alias: "t",
        type: "string",
        description: "Tags separated by commas",
      });
    },

    async (argv) => {
   

      const tags = argv.tags
        ? argv.tags.split(",")
        : [];

      const note = await newNote(
        argv.note,
        tags
      );

      console.log("New note:");
      console.log(note);
    }
  )



  .command(
    "all",
    "Show all notes",
    () => {},

    async () => {
      const notes = await getAllNotes();

      listNotes(notes);
    }
  )


  .command(
    "find <filter>",
    "Find notes",
    () => {},

    async (argv) => {
      const matches = await findNotes(
        argv.filter
      );

      listNotes(matches);
    }
  )

  .command(
    "remove <id>",
    "Remove one note",
    () => {},

    async (argv) => {
      // IDs in our database are numbers,
      // but terminal arguments may come in as strings
      const id = await removeNote(
        Number(argv.id)
      );

      if (id) {
        console.log(`Removed note: ${id}`);
      } else {
        console.log("Note not found");
      }
    }
  )

  .command(
    "clean",
    "Remove all notes",
    () => {},

    async () => {
      await removeAllNotes();

      console.log("Database reset");
    }
  )



  .command(
    "web [port]",
    "Show notes in the browser",

    (yargs) => {
      return yargs.positional("port", {
        type: "number",
        default: 5000,
        description: "Port for the server",
      });
    },

    async (argv) => {
      // First get all notes
      const notes = await getAllNotes();

      // Then give those notes to our server
      // argv.port is the port we want to use
      start(notes, argv.port);
    }
  )

  .parse();