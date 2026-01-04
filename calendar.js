(() => {
  const MONTHS = [
    "Vexrise",
    "Frosthold",
    "Thawbreak",
    "Seedsow",
    "Bloomtide",
    "Solpeak",
    "Highfire",
    "Harvestgold",
    "Shadowrise",
    "Longnight"
  ];

  const DAYS_PER_MONTH = 36;
  const VEXDAYS = 5;
  const DAYS_PER_YEAR = MONTHS.length * DAYS_PER_MONTH + VEXDAYS;
  const OCTAVE_DAYS = 8;

  const PHASES = [
    "New",
    "Waxing Crescent",
    "First Quarter",
    "Waxing Gibbous",
    "Full",
    "Waning Gibbous",
    "Last Quarter",
    "Waning Crescent"
  ];

  function getMonthIndex(monthName) {
    return MONTHS.findIndex(
      (month) => month.toLowerCase() === monthName.toLowerCase()
    );
  }

  function isValidDay(day) {
    return Number.isInteger(day) && day >= 1 && day <= DAYS_PER_MONTH;
  }

  function buildDate({ day, month, year, timeOfDay, location } = {}) {
    return {
      day: day ?? 1,
      month: month ?? MONTHS[0],
      year: year ?? 2847,
      timeOfDay: timeOfDay ?? "Morning",
      location: location ?? "Unknown"
    };
  }

  function dayOfYear({ day, month }) {
    const monthIndex = getMonthIndex(month);
    if (monthIndex === -1 || !isValidDay(day)) {
      return 0;
    }
    return monthIndex * DAYS_PER_MONTH + (day - 1);
  }

  function dayOfWeek({ day, month }) {
    const dayIndex = dayOfYear({ day, month });
    return dayIndex % OCTAVE_DAYS;
  }

  function moonPhase(dayCount, cycleLength) {
    const phaseIndex = Math.floor(
      ((dayCount % cycleLength) / cycleLength) * PHASES.length
    );
    return {
      name: PHASES[phaseIndex % PHASES.length],
      day: dayCount % cycleLength,
      cycleLength
    };
  }

  function moonPhases(dateState) {
    const dayIndex = dayOfYear(dateState);
    const yearOffset = (dateState.year - 1) * DAYS_PER_YEAR;
    const absoluteDay = yearOffset + dayIndex;

    return {
      solara: moonPhase(absoluteDay, 36),
      nyxara: moonPhase(absoluteDay, 24)
    };
  }

  function formatDate(dateState) {
    return `${dateState.day}${ordinalSuffix(dateState.day)} of ${dateState.month}, ${dateState.year} AV`;
  }

  function ordinalSuffix(day) {
    const mod10 = day % 10;
    const mod100 = day % 100;
    if (mod10 === 1 && mod100 !== 11) return "st";
    if (mod10 === 2 && mod100 !== 12) return "nd";
    if (mod10 === 3 && mod100 !== 13) return "rd";
    return "th";
  }

  function selfTest() {
    const sample = buildDate({ day: 15, month: "Harvestgold", year: 2847 });
    const index = dayOfYear(sample);
    return index === 7 * DAYS_PER_MONTH + 14;
  }

  window.VTSSCalendar = {
    MONTHS,
    DAYS_PER_MONTH,
    DAYS_PER_YEAR,
    OCTAVE_DAYS,
    buildDate,
    getMonthIndex,
    isValidDay,
    dayOfYear,
    dayOfWeek,
    moonPhases,
    formatDate,
    ordinalSuffix,
    selfTest
  };
})();
