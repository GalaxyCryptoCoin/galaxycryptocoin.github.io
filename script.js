const counters = document.querySelectorAll("[data-counter]");
const galPriceElement = document.getElementById("gal-price");
const galPriceMetaElement = document.getElementById("gal-price-meta");
const verifiedGalaxyCountElement = document.getElementById("verified-galaxy-count");

const formatNumber = (value) => value.toLocaleString("en-GB");
const currencyFormatter = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 2
});

const animateCounter = (element) => {
  const target = Number(element.dataset.counter);
  const duration = 1400;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = formatNumber(Math.floor(target * eased));

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  };

  requestAnimationFrame(tick);
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    }

    animateCounter(entry.target);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.5 });

counters.forEach((counter) => observer.observe(counter));

const VERIFIED_BASE = 10000000;
const VERIFIED_START = Date.UTC(2026, 3, 1, 0, 0, 0);

const updateVerifiedGalaxyCount = () => {
  if (!verifiedGalaxyCountElement) {
    return;
  }

  const elapsedMinutes = Math.max(
    0,
    Math.floor((Date.now() - VERIFIED_START) / 60000)
  );

  verifiedGalaxyCountElement.textContent = formatNumber(VERIFIED_BASE + elapsedMinutes);
};

const updateGalacticPrice = () => {
  if (!galPriceElement || !galPriceMetaElement) {
    return;
  }

  const now = new Date();
  const secondsToday = (
    now.getUTCHours() * 3600 +
    now.getUTCMinutes() * 60 +
    now.getUTCSeconds() +
    now.getUTCMilliseconds() / 1000
  );

  const dayOfYear = Math.floor((Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate()
  ) - Date.UTC(now.getUTCFullYear(), 0, 0)) / 86400000);

  const intradayWave = Math.sin(secondsToday / 4300) * 180000;
  const yearlyDrift = dayOfYear * 420;
  const cosmicMomentum = (secondsToday / 86400) * 9500;
  const galValue = 10000000 + yearlyDrift + intradayWave + cosmicMomentum;

  galPriceElement.textContent = currencyFormatter.format(galValue);
  galPriceMetaElement.textContent = `1 GAL at ${now.toUTCString().replace(" GMT", " UTC")}`;
};

updateVerifiedGalaxyCount();
updateGalacticPrice();
setInterval(updateVerifiedGalaxyCount, 1000);
setInterval(updateGalacticPrice, 1000);
