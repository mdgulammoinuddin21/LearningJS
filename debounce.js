let counter = 0;
const getData = (e) => {
    //API Call
    console.log(`Fetching Data... ${e.target.value} ${counter++}`);
};

const debounce = function(fn, delay) {

    let timer;

    return function(...args) {
        let context = this;
        clearTimeout(timer);

        timer = setTimeout(() => {
            fn.apply(context, args);
        }, delay);
    }
}

const debouncedFuction = debounce(getData, 500);