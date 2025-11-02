import * as Navigation from './navigation.js';
import * as FileOperations from './fileOperations.js';
import * as OsInfo from './osInfo.js';
import * as Hash from './hash.js';
import * as Compression from './compression.js';

export class Operations {
  constructor(fileManager) {
    this.fileManager = fileManager;
  }

  async navigateUp(dir) {
    return await Navigation.navigateUp(dir);
  }

  async changeDirectory(pathArg, currentDir) {
    return await Navigation.changeDirectory(pathArg, currentDir);
  }

  async listDirectory(dir) {
    return await Navigation.listDirectory(dir);
  }

  async readFile(filePath, currentDir) {
    await FileOperations.readFile(filePath, currentDir);
  }

  async createFile(fileName, currentDir) {
    await FileOperations.createFile(fileName, currentDir);
  }

  async renameFile(filePath, newName, currentDir) {
    await FileOperations.renameFile(filePath, newName, currentDir);
  }

  async copyFile(sourcePath, destPath, currentDir) {
    await FileOperations.copyFile(sourcePath, destPath, currentDir);
  }

  async moveFile(sourcePath, destPath, currentDir) {
    await FileOperations.moveFile(sourcePath, destPath, currentDir);
  }

  async deleteFile(filePath, currentDir) {
    await FileOperations.deleteFile(filePath, currentDir);
  }

  async createDirectory(dirName, currentDir) {
    await FileOperations.createDirectory(dirName, currentDir);
  }

  async getOsInfo(option) {
    await OsInfo.getOsInfo(option);
  }

  async calculateHash(filePath, currentDir) {
    await Hash.calculateHash(filePath, currentDir);
  }

  async compressFile(sourcePath, destPath, currentDir) {
    await Compression.compressFile(sourcePath, destPath, currentDir);
  }

  async decompressFile(sourcePath, destPath, currentDir) {
    await Compression.decompressFile(sourcePath, destPath, currentDir);
  }
}

