(() => {
  const STORAGE_KEY = "vtss_state";

  function loadState() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch (error) {
      console.warn("VTSS: failed to parse state", error);
      return null;
    }
  }

  function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function createState(calendar) {
    const saved = loadState();
    const base = calendar.buildDate(saved ?? {});
    return {
      ...base,
      ...saved
    };
  }

  function updateState(currentState, updates, calendar) {
    const nextState = {
      ...currentState,
      ...updates
    };

    if (!calendar.isValidDay(nextState.day)) {
      nextState.day = currentState.day;
    }

    if (calendar.getMonthIndex(nextState.month) === -1) {
      nextState.month = currentState.month;
    }

    saveState(nextState);
    return nextState;
  }

  function selfTest(calendar) {
    const base = calendar.buildDate({ day: 1, month: "Vexrise" });
    const updated = updateState(base, { day: 5 }, calendar);
    return updated.day === 5;
  }

  window.VTSSState = {
    STORAGE_KEY,
    loadState,
    saveState,
    createState,
    updateState,
    selfTest
  };
})();
