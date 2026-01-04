(() => {
  const PANEL_ID = "vtss-panel";

  function createPanel() {
    if ($(`#${PANEL_ID}`).length) {
      return $(`#${PANEL_ID}`);
    }

    const panel = $(
      `<div id="${PANEL_ID}" class="vtss-panel">
        <div class="vtss-panel__header">
          <span>VTSS</span>
          <button type="button" class="vtss-panel__toggle">–</button>
        </div>
        <div class="vtss-panel__body">
          <div class="vtss-row"><strong>Date:</strong> <span class="vtss-date"></span></div>
          <div class="vtss-row"><strong>Octave:</strong> <span class="vtss-octave"></span></div>
          <div class="vtss-row"><strong>Time:</strong> <span class="vtss-time"></span></div>
          <div class="vtss-row"><strong>Location:</strong> <span class="vtss-location"></span></div>
          <div class="vtss-row"><strong>Solara:</strong> <span class="vtss-solara"></span></div>
          <div class="vtss-row"><strong>Nyxara:</strong> <span class="vtss-nyxara"></span></div>
        </div>
      </div>`
    );

    $("body").append(panel);
    return panel;
  }

  function updatePanel(panel, viewModel) {
    panel.find(".vtss-date").text(viewModel.dateLabel);
    panel.find(".vtss-octave").text(viewModel.octaveLabel);
    panel.find(".vtss-time").text(viewModel.timeOfDay);
    panel.find(".vtss-location").text(viewModel.location);
    panel.find(".vtss-solara").text(viewModel.solaraLabel);
    panel.find(".vtss-nyxara").text(viewModel.nyxaraLabel);
  }

  function enableDrag(panel) {
    let dragging = false;
    let offsetX = 0;
    let offsetY = 0;

    panel.find(".vtss-panel__header").on("mousedown", (event) => {
      dragging = true;
      const position = panel.offset();
      offsetX = event.pageX - position.left;
      offsetY = event.pageY - position.top;
      panel.addClass("vtss-panel--dragging");
    });

    $(document).on("mousemove", (event) => {
      if (!dragging) return;
      panel.css({
        left: event.pageX - offsetX,
        top: event.pageY - offsetY
      });
    });

    $(document).on("mouseup", () => {
      dragging = false;
      panel.removeClass("vtss-panel--dragging");
    });
  }

  function enableToggle(panel) {
    panel.find(".vtss-panel__toggle").on("click", () => {
      panel.toggleClass("vtss-panel--collapsed");
    });
  }

  function buildViewModel(state, calendar, moonData) {
    const octaveDay = calendar.dayOfWeek(state);
    return {
      dateLabel: calendar.formatDate(state),
      octaveLabel: `Day ${octaveDay + 1}`,
      timeOfDay: state.timeOfDay,
      location: state.location,
      solaraLabel: `${moonData.solara.name} (Day ${moonData.solara.day + 1}/${moonData.solara.cycleLength})`,
      nyxaraLabel: `${moonData.nyxara.name} (Day ${moonData.nyxara.day + 1}/${moonData.nyxara.cycleLength})`
    };
  }

  function selfTest() {
    return typeof createPanel === "function";
  }

  window.VTSSUI = {
    PANEL_ID,
    createPanel,
    updatePanel,
    enableDrag,
    enableToggle,
    buildViewModel,
    selfTest
  };
})();
