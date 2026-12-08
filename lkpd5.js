// no 1
    // function o (){      try{let i = 0
    //         for(i=1;i <= 50;i++) {
    //             console.log(i)
    //         }}catch(err){
    //         alert("ada yang salah \n"+ err.name + " "+ err.message);
    //     }}
    //         o ()
// no 2
// function o(){      try{ let i = 0
//      for(i=1;i <= 50;i++) {
//           if(i%2 != 0){
//             console.log(i+" ganjil")
//           }    }}catch(err){
//             alert("ada yang salah \n"+ err.name + " "+ err.message);
//         }
//    }
//           o ()

// function o(){      try{  let angka = 0
//     while(angka<50){
//         angka++
//         if(angka%2!=0){
//             console.log("ganjil "+ angka)
//         }
//     }}catch(err){
//             alert("ada yang salah \n"+ err.name + " "+ err.message);
//         }
  
// }
// o()

// //no 3
// function o(){      try{
//      for(i=1;i <= 50;i++) {
//           if(i%2 == 0){
//             console.log(i+" genap")
//           }    }}catch(err){
//             alert("ada yang salah \n"+ err.name + " "+ err.message);
//         }}o()
//no 4
// function o (){      try{for(i=1;i <= 50;i++) {
//           if(i%2 != 0){
//             console.log(i+" ganjil")
//           }else{console.log (i+" genap")}    }}catch(err){
//             alert("ada yang salah \n"+ err.name + " "+ err.message);
//         }
//      }o()
// no 50]

function o() {
    for (let tahun = 1600; tahun <= 2026; tahun++) {
        if (tahun % 400 == 0 || tahun % 4 == 0 && tahun % 100 != 0) {
            console.log(tahun + " ini tahun kabisat");
        } else {
            console.log(tahun + " ini bukan tahun kabisat");
        }
    } 
}

o();