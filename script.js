// Tab Switching Logic
function openTab(evt, tabName) {
    const contents = document.getElementsByClassName("tab-content");
    for (let i = 0; i < contents.length; i++) {
        contents[i].classList.remove("active");
    }
    const links = document.getElementsByClassName("tab-link");
    for (let i = 0; i < links.length; i++) {
        links[i].classList.remove("active");
    }
    document.getElementById(tabName).classList.add("active");
    evt.currentTarget.classList.add("active");
}

// Modal Control
const modal = document.getElementById("contactModal");
const btns = document.querySelectorAll(".btn-primary, .trigger-modal");
const closeBtn = document.querySelector(".close-btn");

btns.forEach(btn => {
    btn.onclick = () => modal.style.display = "block";
});

closeBtn.onclick = () => modal.style.display = "none";

window.onclick = (event) => {
    if (event.target == modal) modal.style.display = "none";
}

// Form Submission Simulation
document.getElementById("inquiryForm").addEventListener("submit", function(e) {
    e.preventDefault();
    this.classList.add("hidden");
    document.getElementById("formFeedback").classList.remove("hidden");
});
