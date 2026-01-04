(() => {
  const headerPattern = /^\[(.+?),\s*(\d+)(?:st|nd|rd|th)\s+of\s+([A-Za-z]+),\s*(\d+)\s*AV,\s*([^\]]+)\]$/i;

  function parseDateHeader(text) {
    if (typeof text !== "string") return null;
    const trimmed = text.trim();
    const match = trimmed.match(headerPattern);
    if (!match) return null;

    const [, location, day, month, year, timeOfDay] = match;
    return {
      location: location.trim(),
      day: Number(day),
      month: month.trim(),
      year: Number(year),
      timeOfDay: timeOfDay.trim()
    };
  }

  function findHeaderInText(text) {
    if (typeof text !== "string") return null;
    const lines = text.split(/\r?\n/);
    for (const line of lines) {
      const result = parseDateHeader(line);
      if (result) return result;
    }
    return null;
  }

  function selfTest() {
    const sample = "[Location, 15th of Harvestgold, 2847 AV, Afternoon]";
    const result = parseDateHeader(sample);
    return result?.day === 15 && result?.month === "Harvestgold";
  }

  window.VTSSParser = {
    parseDateHeader,
    findHeaderInText,
    selfTest
  };
})();
