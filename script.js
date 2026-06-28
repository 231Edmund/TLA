const titleBtn = document.getElementById("title-btn");
titleBtn.addEventListener("mouseenter", ()=>{
    titleBtn.classList.add("fade-out");
    setTimeout(() => {
        titleBtn.textContent = "The Liberian Academy";
        titleBtn.classList.remove("fade-out");
    }, 300);
});
titleBtn.addEventListener("mouseleave", ()=>{
    titleBtn.classList.add("fade-out");
    setTimeout(() => {
        titleBtn.textContent = "TLA";
        titleBtn.classList.remove("fade-out");
    }, 300);
});