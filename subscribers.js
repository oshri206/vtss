(() => {
  const listeners = new Set();

  function subscribe(callback) {
    if (typeof callback === "function") {
      listeners.add(callback);
    }
    return () => unsubscribe(callback);
  }

  function unsubscribe(callback) {
    listeners.delete(callback);
  }

  function notify(payload) {
    listeners.forEach((listener) => {
      try {
        listener(payload);
      } catch (error) {
        console.warn("VTSS: subscriber error", error);
      }
    });
  }

  function selfTest() {
    let called = false;
    const handler = () => {
      called = true;
    };
    subscribe(handler);
    notify({});
    unsubscribe(handler);
    return called;
  }

  window.VTSSSubscribers = {
    subscribe,
    unsubscribe,
    notify,
    selfTest
  };
})();
