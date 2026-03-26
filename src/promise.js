var igeret = new Promise((resolve, reject) => {
    // let a = 35;
    let a = 65;
    if(a <= 60) {
        resolve('Sikeres');
    }else {
        reject('Majd legközelebb');
    }
});

igeret.then((result) => {
    console.log(result);
}).catch((error) => {
    console.error(error);
})