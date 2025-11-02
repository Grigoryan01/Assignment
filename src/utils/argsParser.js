export function parseArguments() {
  const args = process.argv.slice(2);
  const result = {};

  args.forEach(arg => {
    if (arg.startsWith('--')) {
      const [key, value] = arg.substring(2).split('=');
      result[key] = value;
    }
  });

  return result;
}

