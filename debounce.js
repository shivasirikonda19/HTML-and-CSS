function debounce(func, delay) {
  let timer;
  return function () {
    clearTimeout(timer);
    timer = setTimeout(func, delay);
  };
}

function searchHandler() {
  console.log("Searching after typing stopped...");
}

const debouncedSearch = debounce(searchHandler, 3000);

document.getElementById("searchBox")
  .addEventListener("keyup", debouncedSearch);
