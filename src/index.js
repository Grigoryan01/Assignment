import readline from 'readline';
import { homedir } from 'os';
import { Operations } from './operations/index.js';
import { parseArguments } from './utils/argsParser.js';

class FileManager {
  constructor(username) {
    this.username = username;
    this.currentDir = homedir();
    this.operations = new Operations(this);
    this.rl = null;
  }

  async start() {
    console.log(`Welcome to the File Manager, ${this.username}!`);
    
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      prompt: ''
    });

    this.printCurrentDirectory();
    
    this.rl.on('line', async (input) => {
      await this.handleCommand(input.trim());
      this.rl.prompt();
    });

    this.rl.on('close', () => {
      console.log(`\nThank you for using File Manager, ${this.username}, goodbye!`);
      process.exit(0);
    });

    this.rl.prompt();
  }

  printCurrentDirectory() {
    console.log(`You are currently in ${this.currentDir}`);
  }

  async handleCommand(input) {
    if (!input) {
      return;
    }

    if (input === '.exit') {
      this.rl.close();
      return;
    }

    try {
      const commandParts = input.split(' ');
      const command = commandParts[0];
      const args = commandParts.slice(1);

      switch (command) {
        case 'up':
          await this.handleUp();
          break;
        case 'cd':
          await this.handleCd(args);
          break;
        case 'ls':
          await this.handleLs();
          break;
        case 'cat':
          await this.handleCat(args);
          break;
        case 'add':
          await this.handleAdd(args);
          break;
        case 'rn':
          await this.handleRn(args);
          break;
        case 'cp':
          await this.handleCp(args);
          break;
        case 'mv':
          await this.handleMv(args);
          break;
        case 'rm':
          await this.handleRm(args);
          break;
        case 'mkdir':
          await this.handleMkdir(args);
          break;
        case 'os':
          await this.handleOs(args);
          break;
        case 'hash':
          await this.handleHash(args);
          break;
        case 'compress':
          await this.handleCompress(args);
          break;
        case 'decompress':
          await this.handleDecompress(args);
          break;
        default:
          console.log('Invalid input');
      }
    } catch (error) {
      console.log('Operation failed');
    }
  }

  async handleUp() {
    const newDir = await this.operations.navigateUp(this.currentDir);
    if (newDir !== this.currentDir) {
      this.currentDir = newDir;
      this.printCurrentDirectory();
    }
  }

  async handleCd(args) {
    if (args.length !== 1) {
      console.log('Invalid input');
      return;
    }
    this.currentDir = await this.operations.changeDirectory(args[0], this.currentDir);
    this.printCurrentDirectory();
  }

  async handleLs() {
    const files = await this.operations.listDirectory(this.currentDir);
    if (files === null) {
      console.log('Operation failed');
      return;
    }
    files.forEach(file => {
      console.log(`${file.name} ${file.type}`);
    });
  }

  async handleCat(args) {
    if (args.length !== 1) {
      console.log('Invalid input');
      return;
    }
    await this.operations.readFile(args[0], this.currentDir);
  }

  async handleAdd(args) {
    if (args.length !== 1) {
      console.log('Invalid input');
      return;
    }
    await this.operations.createFile(args[0], this.currentDir);
  }

  async handleRn(args) {
    if (args.length !== 2) {
      console.log('Invalid input');
      return;
    }
    await this.operations.renameFile(args[0], args[1], this.currentDir);
  }

  async handleCp(args) {
    if (args.length !== 2) {
      console.log('Invalid input');
      return;
    }
    await this.operations.copyFile(args[0], args[1], this.currentDir);
  }

  async handleMv(args) {
    if (args.length !== 2) {
      console.log('Invalid input');
      return;
    }
    await this.operations.moveFile(args[0], args[1], this.currentDir);
  }

  async handleRm(args) {
    if (args.length !== 1) {
      console.log('Invalid input');
      return;
    }
    await this.operations.deleteFile(args[0], this.currentDir);
  }

  async handleMkdir(args) {
    if (args.length !== 1) {
      console.log('Invalid input');
      return;
    }
    await this.operations.createDirectory(args[0], this.currentDir);
  }

  async handleOs(args) {
    if (args.length !== 1) {
      console.log('Invalid input');
      return;
    }
    await this.operations.getOsInfo(args[0]);
  }

  async handleHash(args) {
    if (args.length !== 1) {
      console.log('Invalid input');
      return;
    }
    await this.operations.calculateHash(args[0], this.currentDir);
  }

  async handleCompress(args) {
    if (args.length !== 2) {
      console.log('Invalid input');
      return;
    }
    await this.operations.compressFile(args[0], args[1], this.currentDir);
  }

  async handleDecompress(args) {
    if (args.length !== 2) {
      console.log('Invalid input');
      return;
    }
    await this.operations.decompressFile(args[0], args[1], this.currentDir);
  }
}

const args = parseArguments();
if (!args.username) {
  console.error('Error: --username argument is required');
  process.exit(1);
}

const fileManager = new FileManager(args.username);
fileManager.start();

