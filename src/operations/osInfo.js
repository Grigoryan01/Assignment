import { EOL, cpus, homedir, userInfo, arch } from 'os';

export async function getOsInfo(option) {
  switch (option) {
    case '--EOL':
      console.log(JSON.stringify(EOL));
      break;
    
    case '--cpus':
      const cpuInfo = cpus();
      console.log(`Overall amount of CPUS: ${cpuInfo.length}`);
      cpuInfo.forEach((cpu, index) => {
        const speedInGhz = (cpu.speed / 1000).toFixed(2);
        console.log(`${index + 1}. Model: ${cpu.model}, Clock rate (in GHz): ${speedInGhz}`);
      });
      break;
    
    case '--homedir':
      console.log(homedir());
      break;
    
    case '--username':
      console.log(userInfo().username);
      break;
    
    case '--architecture':
      console.log(arch());
      break;
    
    default:
      throw new Error('Invalid option');
  }
}

