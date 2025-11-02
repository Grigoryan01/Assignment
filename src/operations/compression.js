import { createReadStream, createWriteStream, promises as fs } from 'fs';
import { createBrotliCompress, createBrotliDecompress } from 'zlib';
import path from 'path';
import { pipeline } from 'stream/promises';

export async function compressFile(sourcePath, destPath, currentDir) {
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
      fullDestPath = path.resolve(fullDestPath, fileName + '.br');
    } else {
      await fs.mkdir(path.dirname(fullDestPath), { recursive: true });
    }
    
    const sourceStream = createReadStream(fullSourcePath);
    const compressStream = createBrotliCompress();
    const destStream = createWriteStream(fullDestPath);
    
    await pipeline(sourceStream, compressStream, destStream);
  } catch (error) {
    throw error;
  }
}

export async function decompressFile(sourcePath, destPath, currentDir) {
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
      const sourceFileName = path.basename(fullSourcePath, '.br');
      fullDestPath = path.resolve(fullDestPath, sourceFileName);
    } else {
      await fs.mkdir(path.dirname(fullDestPath), { recursive: true });
    }
    
    const sourceStream = createReadStream(fullSourcePath);
    const decompressStream = createBrotliDecompress();
    const destStream = createWriteStream(fullDestPath);
    
    await pipeline(sourceStream, decompressStream, destStream);
  } catch (error) {
    throw error;
  }
}

