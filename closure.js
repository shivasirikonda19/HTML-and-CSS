function createCounter() {

    let count = 0;

    function increment() {
        count++;
        console.log("Count increased to ${count}");
    }

    function getCount() {
        return count;
    }

    return {increment, getCount};
}
 
const counter = createCounter();

counter.increment();
counter.increment();
counter.increment();

console.log("Current count: ${counter.getCount()}");