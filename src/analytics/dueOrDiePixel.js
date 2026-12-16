export const DUE_OR_DIE_PIXEL_ID = "2950766205294010";

let initialized = false;

export function trackDueOrDiePageView() {
  if (!window.fbq) {
    const fbq = function () {
      if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
      else fbq.queue.push(arguments);
    };
    window.fbq = fbq;
    if (!window._fbq) window._fbq = fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }

  if (!initialized) {
    window.fbq("init", DUE_OR_DIE_PIXEL_ID);
    initialized = true;
  }
  window.fbq("track", "PageView");
}
