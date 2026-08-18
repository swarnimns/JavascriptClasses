//dowhike

// let x=10

// do{
//     console.log(x)
//     x++}
//     while(x>10)


//for loop
// for (let declaration; relation; inc/dec)

for (let i = 1; i <= 5; i++) {

    let stars = "";

    for (let j = 1; j <= i; j++) {    //5-i
        stars += "*";
    }

    console.log(stars);
}