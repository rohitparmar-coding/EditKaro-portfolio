// Portfolio Filter
// const filterButtons = document.querySelectorAll(".filter-btn");
// const cards = document.querySelectorAll(".card");

// filterButtons.forEach(button => {
//   button.addEventListener("click", () => {
//     // remove active class
//     filterButtons.forEach(btn => btn.classList.remove("active"));
//     button.classList.add("active");

//     const category = button.getAttribute("data-category");

//     cards.forEach(card => {
//       if (category === "all" || card.getAttribute("data-category") === category) {
//         card.style.display = "block";
//       } else {
//         card.style.display = "none";
//       }
//     });
//   });
// });


// Portfolio Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    // remove active class
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const category = button.getAttribute("data-category");

    cards.forEach(card => {
      card.style.opacity = "0";
      card.style.transform = "scale(0.9)";
      setTimeout(() => {
        if (category === "all" || card.getAttribute("data-category") === category) {
          card.style.display = "block";
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "scale(1)";
          }, 100);
        } else {
          card.style.display = "none";
        }
      }, 200);
    });
  });
});
