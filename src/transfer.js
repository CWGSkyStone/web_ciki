const lekerSzallitas = () => {
    return new Promise((szallitas, visszautasitas) => {
        setTimeout(()=> {
            const ran = Math.random();
            console.log(ran);
            if (ran > 0.5) {
                szallitas('-random-');
            }
            visszautasitas('-random-');
        }, 3000);
    });
};

lekerSzallitas().then((rmsg) => {
    console.log('Szállítás történik',rmsg);
}).catch((err) => {
    console.log('Hiba! Sikertelen szállítás!',err)
})