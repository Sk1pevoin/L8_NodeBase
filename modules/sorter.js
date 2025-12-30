function sortIgnoringSpaces(arr) {
    return [...arr].sort((a, b) => {
      const aa = a.replace(/\s+/g, '').toLowerCase();
      const bb = b.replace(/\s+/g, '').toLowerCase();
      if (aa < bb) return -1;
      if (aa > bb) return 1;
      return 0;
    });
  }
  
  module.exports = { sortIgnoringSpaces };