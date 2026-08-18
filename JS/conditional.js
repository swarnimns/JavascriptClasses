//CONTROL STATMENT 



/////////////////////////
// dECISION MAKING



//IF ELSE

let age = 20;

if (age >= 18) {
    console.log("You are an adult");
} else {
    console.log("You are a minor");
}

//IF ELSE IF 

let marks = 75;

if (marks >= 80) {
    console.log("Grade A");
} else if (marks >= 60) {
    console.log("Grade B");
} else if (marks >= 40) {
    console.log("Grade C");
} else {
    console.log("Fail");
}


a = 10
b = 5
c = 15
d = 1
e = 32


// if (a > b){
//     if (c > a){
//         if(c > d){
//             if(e > c){

//             }
//         }
//     }
//}


if (a > b) {

    if (a > c) {

        if (a > d) {

            if (a > e) {
                console.log("a is the biggest");
            } else {
                console.log("e is the biggest");
            }

        } else {

            if (d > e) {
                console.log("d is the biggest");
            } else {
                console.log("e is the biggest");
            }
        }

    } else {

        if (c > d) {

            if (c > e) {
                console.log("c is the biggest");
            } else {
                console.log("e is the biggest");
            }

        } else {

            if (d > e) {
                console.log("d is the biggest");
            } else {
                console.log("e is the biggest");
            }
        }
    }

} else {

    if (b > c) {

        if (b > d) {

            if (b > e) {
                console.log("b is the biggest");
            } else {
                console.log("e is the biggest");
            }

        } else {

            if (d > e) {
                console.log("d is the biggest");
            } else {
                console.log("e is the biggest");
            }
        }

    } else {

        if (c > d) {

            if (c > e) {
                console.log("c is the biggest");
            } else {
                console.log("e is the biggest");
            }

        } else {

            if (d > e) {
                console.log("d is the biggest");
            } else {
                console.log("e is the biggest");
            }
        }
    }
}

