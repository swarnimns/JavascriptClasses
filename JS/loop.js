//dowhike

// let x=10

// do{
//     console.log(x)
//     x++}
//     while(x>10)


//for loop
// for (let declaration; relation; inc/dec)
// let stars = "";

// for (let i = 1; i <= 5; i++) {

//     for (let j = 1; j <= i; j++) {    //5-i
//         stars += "*";
//     }

//     stars += "\n"
    
// }
// console.log(stars);


// for (let i = 1; i <= 5; i++) {

//     let stars = "";

//     for (let j = 1; j <= i; j++) {
//         stars += "*";
//     }

//     console.log(stars);
// }


// for (let i = 1; i <= 5; i++) {

//     let stars = "";

//     for (let j = 1; j <= 5; j++) {

//         if (i == 1 || i == 5 || j == 1 || j == 5) {
//             stars += "* ";
//         } else {
//             stars += "  ";
//         }

//     }

//     console.log(stars);
// }



for (let i = 1; i <= 5; i++) {

    let rows =""

    for(j=1;j<=(5-i);j++){
        rows += " "
    }

    for(k=1;k<=i;k++){
        rows += "*"
    }

    console.log(rows)

}