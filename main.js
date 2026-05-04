const open = document.querySelectorAll(".window");
const li = document.querySelectorAll(".elements li");

li.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    open[index].classList.add("opened");
  });
});
