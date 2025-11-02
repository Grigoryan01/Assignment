import { promises as fs } from 'fs';
import path from 'path';

export async function navigateUp(dir) {
  try {
    const parentDir = path.dirname(dir);
  
    if (parentDir === dir) {
      return dir;
    }
    
    return parentDir;
  } catch (error) {
    throw error;
  }
}

export async function changeDirectory(targetPath, currentDir) {
  try {
    let newPath;
    if (path.isAbsolute(targetPath)) {
      newPath = targetPath;
    } else {
      newPath = path.resolve(currentDir, targetPath);
    }
    
    const stat = await fs.stat(newPath);
    if (!stat.isDirectory()) {
      throw new Error('Not a directory');
    }
    
    return newPath;
  } catch (error) {
    throw error;
  }
}

export async function listDirectory(dir) {
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    
    const files = [];
    const folders = [];
    
    for (const entry of entries) {
      const item = {
        name: entry.name,
        type: entry.isDirectory() ? 'directory' : 'file'
      };
      
      if (entry.isDirectory()) {
        folders.push(item);
      } else {
        files.push(item);
      }
    }
    
    folders.sort((a, b) => a.name.localeCompare(b.name));
    files.sort((a, b) => a.name.localeCompare(b.name));
    
    return [...folders, ...files];
  } catch (error) {
    return null;
  }
}

