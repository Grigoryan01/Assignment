import { createReadStream, createWriteStream, promises as fs } from 'fs';
import path from 'path';
import { pipeline } from 'stream/promises';

export async function readFile(filePath, currentDir) {
  try {
    let fullPath;
    if (path.isAbsolute(filePath)) {
      fullPath = filePath;
    } else {
      fullPath = path.resolve(currentDir, filePath);
    }
    
    const stream = createReadStream(fullPath, { encoding: 'utf8' });
    
    stream.on('data', (chunk) => {
      process.stdout.write(chunk);
    });
    
    await new Promise((resolve, reject) => {
      stream.on('end', resolve);
      stream.on('error', reject);
    });
    
    console.log(); 
  } catch (error) {
    throw error;
  }
}

export async function createFile(fileName, currentDir) {
  try {
    const filePath = path.resolve(currentDir, fileName);
    await fs.writeFile(filePath, '', { flag: 'wx' }); // wx flag ensures file doesn't exist
  } catch (error) {
    throw error;
  }
}

export async function renameFile(sourcePath, newName, currentDir) {
  try {
    let fullSourcePath;
    if (path.isAbsolute(sourcePath)) {
      fullSourcePath = sourcePath;
    } else {
      fullSourcePath = path.resolve(currentDir, sourcePath);
    }
    
    const dirName = path.dirname(fullSourcePath);
    const newPath = path.resolve(dirName, newName);
    
    await fs.rename(fullSourcePath, newPath);
  } catch (error) {
    throw error;
  }
}

export async function copyFile(sourcePath, destPath, currentDir) {
  try {
    let fullSourcePath;
    if (path.isAbsolute(sourcePath)) {
      fullSourcePath = sourcePath;
    } else {
      fullSourcePath = path.resolve(currentDir, sourcePath);
    }
    
    let fullDestPath;
    if (path.isAbsolute(destPath)) {
      fullDestPath = destPath;
    } else {
      fullDestPath = path.resolve(currentDir, destPath);
    }
    
    const destStat = await fs.stat(fullDestPath).catch(() => null);
    if (destStat && destStat.isDirectory()) {
      const fileName = path.basename(fullSourcePath);
      fullDestPath = path.resolve(fullDestPath, fileName);
    } else {
      await fs.mkdir(path.dirname(fullDestPath), { recursive: true });
    }
    
    const sourceStream = createReadStream(fullSourcePath);
    const destStream = createWriteStream(fullDestPath);
    
    await pipeline(sourceStream, destStream);
  } catch (error) {
    throw error;
  }
}

export async function moveFile(sourcePath, destPath, currentDir) {
  try {
    await copyFile(sourcePath, destPath, currentDir);
    await deleteFile(sourcePath, currentDir);
  } catch (error) {
    throw error;
  }
}

export async function deleteFile(filePath, currentDir) {
  try {
    let fullPath;
    if (path.isAbsolute(filePath)) {
      fullPath = filePath;
    } else {
      fullPath = path.resolve(currentDir, filePath);
    }
    
    await fs.unlink(fullPath);
  } catch (error) {
    throw error;
  }
}

export async function createDirectory(dirName, currentDir) {
  try {
    const dirPath = path.resolve(currentDir, dirName);
    await fs.mkdir(dirPath);
  } catch (error) {
    throw error;
  }
}

