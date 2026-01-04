(() => {
  const calendar = window.VTSSCalendar;
  const parser = window.VTSSParser;
  const stateModule = window.VTSSState;
  const subscribers = window.VTSSSubscribers;
  const ui = window.VTSSUI;

  if (!calendar || !parser || !stateModule || !subscribers || !ui) {
    console.warn("VTSS: missing modules, cannot initialize.");
    return;
  }

  function runSelfTests() {
    const results = [
      { name: "calendar", passed: calendar.selfTest() },
      { name: "parser", passed: parser.selfTest() },
      { name: "state", passed: stateModule.selfTest(calendar) },
      { name: "subscribers", passed: subscribers.selfTest() },
      { name: "ui", passed: ui.selfTest() }
    ];

    const failed = results.filter((test) => !test.passed).map((test) => test.name);
    if (failed.length) {
      console.warn("VTSS: module self-tests failed", failed);
      return false;
    }
    return true;
  }

  function createStatePayload(state) {
    const moons = calendar.moonPhases(state);
    return {
      state: { ...state },
      moons
    };
  }

  function connect() {
    let currentState = stateModule.createState(calendar);

    const panel = ui.createPanel();
    ui.enableDrag(panel);
    ui.enableToggle(panel);

    function refresh() {
      const moons = calendar.moonPhases(currentState);
      ui.updatePanel(panel, ui.buildViewModel(currentState, calendar, moons));
      subscribers.notify({ state: { ...currentState }, moons });
    }

    function updateState(updates) {
      currentState = stateModule.updateState(currentState, updates, calendar);
      refresh();
    }

    function handleNarrativeText(text) {
      const parsed = parser.findHeaderInText(text);
      if (!parsed) return;
      updateState(parsed);
    }

    const eventSource = window.eventSource;
    if (eventSource?.on) {
      eventSource.on("messageReceived", (data) => {
        const message =
          data?.mes ??
          data?.message ??
          data?.text ??
          data?.content ??
          data?.message?.text ??
          data;
        if (typeof message === "string") {
          handleNarrativeText(message);
        }
      });

      eventSource.on("chatChanged", (data) => {
        const message = data?.lastMessage ?? data?.message ?? data?.text;
        if (typeof message === "string") {
          handleNarrativeText(message);
        }
      });
    }

    refresh();

    window.VTSS = {
      getState: () => ({ ...currentState }),
      setState: updateState,
      subscribe: subscribers.subscribe,
      unsubscribe: subscribers.unsubscribe,
      refresh,
      parseHeader: parser.parseDateHeader
    };
  }

  $(document).ready(() => {
    if (!runSelfTests()) {
      return;
    }
    connect();
  });
})();
