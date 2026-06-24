// Welcome Message
window.onload = function () {
    console.log("Welcome to ENZY ROYAL COLLEGE");
};

// Contact Button Alert
function showMessage() {
    alert(
        "Thank you for contacting ENZY ROYAL COLLEGE. We will get back to you soon."
    );
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Change Header Background on Scroll
window.addEventListener("scroll", function() {

    const header = document.querySelector("header");

    if(window.scrollY > 100){
        header.style.background = "#5e0080";
    } else {
        header.style.background = "rgba(128,0,128,0.95)";
    }
});