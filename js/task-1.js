const liItems = document.querySelectorAll(".item");

console.log(`Number of categories: ${liItems.length}`);

liItems.forEach((item) => {
  const category = item.querySelector("h2").textContent;
  const liItem = item.querySelectorAll("li").length;

  console.log(`Category: ${category}`);
  console.log(`Elements: ${liItem}`);
});
