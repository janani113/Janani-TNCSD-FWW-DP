// script.js

// 1. Change photo when clicked

document.addEventListener("DOMContentLoaded", function () {

  const photo = document.querySelector(".photo img");

  if (photo) {

    photo.addEventListener("click", () => {

      const newUrl = prompt("Enter a new photo URL:");

      if (newUrl) {

        photo.src = newUrl;

      }

    });

  }

  // 2. Add a "Download PDF" button

  const downloadBtn = document.createElement("button");

  downloadBtn.textContent = "Download Resume";

  downloadBtn.style.cssText =

    "margin:20px; padding:10px 16px; border:none; background:#b89aa0; color:#fff; font-weight:bold; border-radius:6px; cursor:pointer;";

  

  document.body.insertBefore(downloadBtn, document.body.firstChild);

  downloadBtn.addEventListener("click", () => {

    window.print(); // Opens print dialog (user can Save as PDF)

  });

  // 3. Smooth scroll to sections when section titles are clicked

  const titles = document.querySelectorAll(".section-title");

  titles.forEach((title) => {

    title.style.cursor = "pointer";

    title.addEventListener("click", () => {

      title.scrollIntoView({ behavior: "smooth", block: "start" });

    });

  });

});