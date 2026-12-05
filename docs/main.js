// Marker dagens åpningstid (norsk tid)
const weekday = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "Europe/Oslo" }).format(new Date());
const dayNumber = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(weekday);
document.querySelector(`[data-days="${dayNumber}"]`)?.classList.add("today");

document.getElementById("year").textContent = new Date().getFullYear();

// Myk innfading når seksjoner kommer til syne
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }
  }, { rootMargin: "0px 0px -10% 0px" });
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

// Skjul den faste bestillingsknappen på mobil så lenge knappen øverst er synlig
const sticky = document.querySelector(".sticky");
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => sticky.classList.toggle("hidden", entry.isIntersecting))
    .observe(document.querySelector(".actions"));
}
