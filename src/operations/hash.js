import { createReadStream } from 'fs';
import { createHash } from 'crypto';
import path from 'path';

export async function calculateHash(filePath, currentDir) {
  try {
    let fullPath;
    if (path.isAbsolute(filePath)) {
      fullPath = filePath;
    } else {
      fullPath = path.resolve(currentDir, filePath);
    }
    
    const hash = createHash('sha256');
    const stream = createReadStream(fullPath);
    
    stream.on('data', (chunk) => {
      hash.update(chunk);
    });
    
    await new Promise((resolve, reject) => {
      stream.on('end', () => {
        console.log(hash.digest('hex'));
        resolve();
      });
      stream.on('error', reject);
    });
  } catch (error) {
    throw error;
  }
}

