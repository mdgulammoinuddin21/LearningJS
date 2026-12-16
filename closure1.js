function print(x) {
    let i;
    for(i=1;i<=x;i++) {
        setTimeout(() => {
            console.log(i);
        }, 1000);
    }

}

print(5);