document.getElementById("year").textContent = new Date().getFullYear();

// Scroll progress bar
const bar = document.getElementById("progress");
addEventListener("scroll", () => {
    const h = document.documentElement;
    bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
});

// Counters (text is already correct in the HTML, this just animates it)
function count(node) {
    const to = +node.dataset.to, suffix = node.dataset.s || "", start = performance.now();
    (function f(now) {
        const p = Math.min((now - start) / 1600, 1), e = 1 - Math.pow(1 - p, 3);
        node.textContent = Math.round(to * e) + suffix;
        if (p < 1) requestAnimationFrame(f);
    })(start);
}
const counted = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { count(e.target); counted.unobserve(e.target); }
}), { threshold: 0.6 });
document.querySelectorAll("[data-to]").forEach((n) => counted.observe(n));

// Reveal the work gallery when a skill is selected.
const skillLinks = document.querySelectorAll(".skill-link");
const workGallery = document.getElementById("skill-work-gallery");
const selectedSkill = document.getElementById("selected-skill");
const closeGallery = workGallery.querySelector(".gallery-close");
let activeSkillLink;

skillLinks.forEach((link) => link.addEventListener("click", (event) => {
    event.preventDefault();
    activeSkillLink = link;
    selectedSkill.textContent = link.dataset.skill;
    skillLinks.forEach((item) => item.setAttribute("aria-expanded", String(item === link)));
    workGallery.hidden = false;
    workGallery.classList.remove("is-visible");
    requestAnimationFrame(() => workGallery.classList.add("is-visible"));
    workGallery.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start"
    });
}));

closeGallery.addEventListener("click", () => {
    workGallery.hidden = true;
    workGallery.classList.remove("is-visible");
    skillLinks.forEach((link) => link.setAttribute("aria-expanded", "false"));
    activeSkillLink?.focus();
});

// Gentle reveal on scroll (content stays visible if this ever fails)
document.documentElement.classList.add("js");
const items = document.querySelectorAll(".case,.card,.steps li,.panel");
items.forEach((n) => n.classList.add("pre"));
const reveal = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("show"); reveal.unobserve(e.target); }
}), { threshold: 0.12 });
items.forEach((n) => reveal.observe(n));
setTimeout(() => items.forEach((n) => n.classList.add("show")), 2500);