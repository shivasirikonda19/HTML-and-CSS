function throttle(func, limit) {
  let allow = true;

  return function () {
    if (allow) {
      func();
      allow = false;
      setTimeout(() => {
        allow = true;
      }, limit);
    }
  };
}

function clickHandler() {
  console.log("Button clicked (throttled)");
}

const throttledClick = throttle(clickHandler, 1000);

document.getElementById("btn")
  .addEventListener("click", throttledClick);
