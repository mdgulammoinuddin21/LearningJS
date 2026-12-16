let count = 0;
const expensive= (event) => {
    console.log(`Expensive... ${count++}`);
    console.log(event);
    
};

const throttle = function (func, limit) {
    let flag = true;//the inner function i.e throttledFunction remembers it through closure

    return function () {
        let context = this, args = arguments;
        if(flag) {
            func.apply(context, args);
            flag = false;
            setTimeout(() => {
                flag = true;
            }, limit);
        }
    }
}

const throttledFunction = throttle(expensive, 1000);

window.addEventListener("resize", throttledFunction);