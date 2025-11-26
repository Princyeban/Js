let names = [
    "sr",
    "nithu",
    "anju",
    "aishu"
];
// console.log( 
//     names.find((frnds) => frnds.length > 4)
// );

// console.log( names.filter((frnds) => frnds.length >=3));

// console.log(
//     names.filter((frnds)=>
//     {
//     if (frnds.length>=3) {
//         return frnds;
//     } else {
//         return 0;
//     }
//     })
// );

console.log(names.map((frnds)=> (frnds.length <=2 ? frnds : "hyy")
)
);

console.log(
    names.map((frnds)=> {
        if (frnds.length >=3) {
            return "hai";
        } else {
            return "helo";
        }
    }));
