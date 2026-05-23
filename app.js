// var userEmail = prompt("Enter your Email")
// var checkIndex = userEmail.indexOf("@")
// var checkEmailAt = userEmail.trim().includes("@")
// var checkEmailCom = userEmail.trim().endsWith(".com")

// if(userEmail.length==0){
//     alert("Bhai Enter to ker kuch")
// } 

// else if(checkEmailAt && checkEmailCom){
//     alert("Your Email is Correct")
// }
// else if(checkEmailAt==false){
//     alert("Valid Email , Enter @ Sign")
// }
// else if(!checkEmailCom==false){
//     alert("Enter Valid, Enter add .com")
// }





// jhsadhgajlkfdhgajkhfdsgjkahfdkj







// var userEmail = prompt("Enter Your email");
// if (userEmail.length == 0) {
//   alert("bhai enter to kr kch data");
// }
// else{
//   var checkIndex = userEmail.indexOf("@"); //check index
//   var checkemailAt = userEmail.trim().includes("@"); // check @
//   var checkemailCom = userEmail.trim().endsWith(".com"); // check end per .com
// if ( checkemailAt && checkIndex < 3){
//     alert("bhai must enter 3 letter before @");
// } 
// else if (checkemailAt == false){
//     alert("Enter Valid email and add @");
// } 
// else if (checkemailCom == false){
//     alert("Enter Valid email or add .com");
// } 
// else if (checkemailAt && checkemailCom){
//     alert("your email is correct ");
// }
// }




// jhjfhasdjhfsajhdfakjshdfkjashdfkjadshf

// var data = "new 1  new 2  new fgakjhfjh jhaldskjfh djfh ahgkjhakjahd ajhdskj new"
// var dataIndex = data.lastIndexOf("new")
// var newdata = data.slice(0,dataIndex) + "smit" + data.slice(dataIndex+3)

// console.log(newdata)













// jhdfkhasdjkfhajhgfjasdfjhasdkjfaa











var a = prompt("enter Paragraph").toUpperCase()
var replace = confirm("Do you want to replace any value")
if(replace==true){
    var userInput = prompt("Enter\n 1 for replace start \n 2 for end ")
   var replaceWord = prompt("enter word for replace").toUpperCase()
   var newWord = prompt("enter new word").toUpperCase()
   if(userInput==1){
    a= a.replace(replaceWord,newWord)
   }
   else if(userInput==2){
    var indexOf = a.lastIndexOf(replaceWord)  //28
    var replacelength = replaceWord.length //14
    a = a.slice(0,indexOf)+newWord+a.slice(indexOf+replacelength)
    a.slice(0,28)+GD+a.slice(44)
// 0 TO 27
    // web and mobile best course.web and mobile future
    //GD
    // web and mobile best course.GD

   }
   document.write(a)
}


















// javascript quiz:
// string method :
// string 
// 1) charAt
// 2) toUppercase,toLowerCase
// 3) concat
// 4) codeChartAt
// 5) inlcudes: value exit any string
// 6) endsWith
// 7)startWith
// 8) trim
// 9) slice
// 10) split=> string to array
// 11) join => array to string
// funny videos,match video,=> break 
// ascii code : 
// new@gmail.com
// @=>  


    var a = "334"
    var b = Number(a)