const fs = require("fs/promises");

async function createFolder(dir) {
  try {
    await fs.mkdir(dir, { recursive: true });
    console.log(`Folder ready: ${dir}`);
    return dir;
  } catch (err) {
    console.error(`Could not create folder: ${err.message}`);
    throw err;
  }
}

createFolder("/home/njox/imagen");
