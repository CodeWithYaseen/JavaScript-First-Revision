// console.log("JavaScript Connected");

/////////    Chapter 1 (Alert) ///////////

// alert("Wellcome to my Website")

// alert("Error! Please enter a valid password.");

// alert("Wellcome to JS Land...\nHappy Coding! ")

// alert("Wellcome to JS Land...")
// alert("Happy Coding!\n⬜ Prevent this page from creating additional dialogs");

// console.log("Hello... I can run JS through my browser console");


///////////  Chapter 2 (Variable for Strings)//////////

// var userName ;
// var myName = "Muhammad Yaseen";
// var messege ;
// messege = "Hello World";
// alert(messege);


// var fullName = "Muhammad Yaseen";
// alert(fullName);
// var age = 19; 
// alert(age + " year old");
// var course = "Web Development";
// alert(course);

// var one = "Pizza";
// one += "\nPizz";
// one += "\nPiz";
// one += "\nPi";
// one += "\nP";

// alert(one);

// var email = "yaseen2409d@gmail.com";
// alert("My email address is " + email);

// var book = "A Smarter Way to Learn JavaScript";
// alert("I am trying to learn from the book " + book);

// document.write("Yah! I can write HTML content through JavaScript");

// var line = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
// alert(line);

////////// Chapter 3 (Vaiables for Numbers)////////////  

// var age = 19 ;
// alert("I am " + age + " years old");


// var birthYear = 2006;

// document.write("My birth year is " + birthYear + "<br/>");
// document.write("Data type of my declear variable is " + typeof birthYear);


// var visitorName = "Ali";
// var productTitle = "T-shirt";
// var quantity = "4";
// document.writeln(visitorName + " ordered " + quantity + " "+  productTitle + "(M)" + " On Daraz")

//////    End    ////////////

////// Chapter (Variable Names: Legal & Illegal)


// var name ,age , email;

// var name  , $name , _name , userName, user_name , UserName ;
// var 1name , @fullName, !name  , user name ; const ;

// document.writeln("<h1>Rules for naming JS variables</h1>");
// document.writeln("Variable name can only contain $sign , camelCase , snake_case , PascalCase or _1stName for Example $my_1stVariable <br/>");
// document.writeln("Variable must began with a $sign , unserscore _name or name  for example $myName , _1stName , name <br/>") ;
// document.writeln("Variable names are case sensitve <br/>");
// document.writeln("Variable should not be JS Reseve Keywords <br/>");

////////// Chpter 5 (Math Expressions) ////////////

// var num1 = 3;
// var num2 = 5; 
// var result = num1 + num2;
// document.writeln("Sum of " + num1 + " and " + num2 + " is " + result + "<br/>" );

// var num1 = 3;
// var num2 = 5; 
// var result = num1 - num2;
// document.writeln("Subtraction of " + num1 + " and " + num2 + " is " + result + "<br/>" );

// var num1 = 3;
// var num2 = 5; 
// var result = num1 * num2;
// document.writeln("Multiplication of " + num1 + " and " + num2 + " is " + result + "<br/>" );

// var num1 = 3;
// var num2 = 5; 
// var result = num1 / num2;
// document.writeln("Division of " + num1 + " and " + num2 + " is " + result + "<br/>" );

// var num1 = 5;
// var num2 = 3; 
// var result = num1 % num2;
// document.writeln("Modulas of " + num1 + " and " + num2 + " is " + result + "<br/>" );

// var a ;

// document.writeln("Value after declearation is " + a + "<br/>")

// a = 5;
// document.writeln("Initial Value " + a + "<br/>")
// a++;
// document.writeln("Value After increment is " + a + "<br/>")

// a += 7;

// document.writeln("Value After Addition is " + a + "<br/>")

// a--;
// document.writeln("Value After decrement is " + a + "<br/>")

// a %= 3;
 
// document.writeln("The Reminder is " + a)

// var ticketPrice = 600;
// var buyTicket = 5;
// var result = ticketPrice * 5;
// document.writeln("Total cost to buy ", buyTicket , " tickets to a movie is " + result + "PRK");

// var tableNum = 6
// document.writeln("<h5>Table of "+ tableNum + "</h5>");
// document.writeln(tableNum + " x 1 = " + tableNum * 1 + "<br/>");
// document.writeln(tableNum + " x 2 = " + tableNum * 2 + "<br/>");
// document.writeln(tableNum + " x 3 = " + tableNum * 3 + "<br/>");
// document.writeln(tableNum + " x 4 = " + tableNum * 4 + "<br/>");
// document.writeln(tableNum + " x 5 = " + tableNum * 5 + "<br/>");
// document.writeln(tableNum + " x 6 = " + tableNum * 6 + "<br/>");
// document.writeln(tableNum + " x 7 = " + tableNum * 7 + "<br/>");
// document.writeln(tableNum + " x 8 = " + tableNum * 8 + "<br/>");
// document.writeln(tableNum + " x 9 = " + tableNum * 9 + "<br/>");
// document.writeln(tableNum + " x 10 = " + tableNum * 10 + "<br/>");

// var calcius = 25; 
// var convertIntoFarhen  = (calcius * 9/5) + 32; 
// document.writeln(calcius+"°C is " + convertIntoFarhen+"°F <br/>");

// var farhenheit = 70;
// var farhenheitIntoCalcius  = (farhenheit - 32) * 5 /9; 
// document.writeln(farhenheit+"°F is " + farhenheitIntoCalcius+"°C <br/>");

// var priceOfItem1 = 650;
// var priceOfItem2 = 100;
// var orderQuantity1 = 3;
// var orderQuantity2 = 7;
// var shipingCharges = 100;
// var totalCost = ((priceOfItem1 * orderQuantity1)+(priceOfItem2 * orderQuantity2) + shipingCharges);
// document.writeln("<h2>Shopping Cart</h2>");
// document.writeln("Price of item 1 is " + priceOfItem1 + "<br/>")
// document.writeln("Quantity of item 1 is " + orderQuantity1 + "<br/>")
// document.writeln("Price of item 2 is " + priceOfItem2 + "<br/>")
// document.writeln("Quantity of item 2 is " + orderQuantity2 + "<br/>")
// document.writeln("Shiping Charges " + shipingCharges + "<br/><br/>")
// document.writeln("Total cost of your order is  " + totalCost + "<br/>")

// document.writeln("<h2>Marks Sheet</h2>");

// var totalMarks = 980;
// var obtainMarks = 804;
// var percentage = (obtainMarks * 100) / totalMarks;  
// document.writeln("Total Marks: "+ totalMarks + "<br/>");
// document.writeln("Marks Obtained: "+ obtainMarks + "<br/>");
// document.writeln("Percentage "+percentage.toFixed(2) +  "%");

// var rupee = (10 * 104.80)+(25 * 28);
// document.writeln("Total Currency in PKR:" + rupee);

// var num = 5;
// num += 5;
// num *= 10;
// num /= 2 ;
// document.writeln("Calculation " + num);

// var currentYear = 2025;
// var birthYear = 2006;
// var result = currentYear - birthYear;

// document.writeln("Current Year "+ currentYear + "<br/>");
// document.writeln("Birth Year "+ birthYear+ "<br/>");
// document.writeln("Your Age is: "+ result+ "<br/>");

// var radius = 20;
// var result = (2 * Math.PI * radius).toFixed(2);
// document.writeln("The Circumference is: "+ result + "<br/>");
// var result1 = Math.PI * radius**2 ;
// document.writeln("The area is: " + result1.toFixed(3));

// document.writeln("<h1>The Lifetime Supply Calculator</h1>");

// var favSnack = "Chocolate Ships";
// var currentAge = 19;
// var maxAge = 65;
// var amountOfSnakeDay = 3;
// var result = (maxAge - currentAge)*3;
// document.writeln("Favourite Snack " + favSnack + "<br/>");
// document.writeln("Current Age " + currentAge + "<br/>");
// document.writeln("Estimated Maximum Age " + maxAge + "<br/>");
// document.writeln("Amount of Snack per Day  " + amountOfSnakeDay + "<br/>");
// document.writeln("Your will need " + result +" "+ favSnack + " to last untill the ripe old age of "+ maxAge);

/////////// Chapter 6 (Math Expression)///////

// var a = 10;
// document.writeln("Results <br/> The Value of a is " + a + "<br/>============== <br/>")

// document.writeln("The Value of ++a is: " + ++a +"<br/>")
// document.writeln("Now the Value of a is: " + a +"<br/><br/>")
// document.writeln("The Value of a++ is: " + a++ +"<br/>")
// document.writeln("Now the Value of a is: " + a +"<br/><br/>")
// document.writeln("The Value of --a is: " + --a +"<br/>")
// document.writeln("Now the Value of a is: " + a +"<br/><br/>")
// document.writeln("The Value of a-- is: " + a-- +"<br/>")
// document.writeln("Now the Value of a is: " + a +"<br/>")

// var result = --a - --b + ++b + b--;
// var a = 2 , b = 1;    
// --a;
// --a - --b;
// --a - --b + ++b;
// --a - --b + ++b + b--;
// document.writeln("a is "+ a + "<br/>");
// document.writeln("b is "+ b + "<br/>");
// document.writeln("result is "+ result );

// var userName = prompt("Enter your name here!");
// document.writeln("Wellcome to My Website " + userName);

// var table = prompt("Enter Multiplication Table!", 5);

// document.writeln("<h1>Table of "+ table ,"</h1>");
// document.writeln(table + " x 1 = " + table * 1 + "<br/>");
// document.writeln(table + " x 2 = " + table * 2 + "<br/>");
// document.writeln(table + " x 3 = " + table * 3 + "<br/>");
// document.writeln(table + " x 4 = " + table * 4 + "<br/>");
// document.writeln(table + " x 5 = " + table * 5 + "<br/>");
// document.writeln(table + " x 6 = " + table * 6 + "<br/>");
// document.writeln(table + " x 7 = " + table * 7 + "<br/>");
// document.writeln(table + " x 8 = " + table * 8 + "<br/>");
// document.writeln(table + " x 9 = " + table * 9 + "<br/>");
// document.writeln(table + " x 10 = " + table * 10 + "<br/>");

// var subject1  = prompt("Enter Subject Name 1 here");
// var sMark1 = +prompt("Enter Subject 1 Marks");
// var subject2  = prompt("Enter Subject Name 2 here");
// var sMark2 = +prompt("Enter Subject 2 Marks");
// var subject3  = prompt("Enter Subject Name 3 here");
// var sMark3 = +prompt("Enter Subject 3 Marks");

// var totalMarks = 100 ;
// var allTotal = totalMarks * 3;
// var obtainMarks = sMark1 + sMark2 + sMark3;

// var result = (obtainMarks * 100 ) / allTotal;

// document.writeln("<h5>Subject  Total Marks  Obtained Marks  Percentage </h5>");
// document.writeln(subject1 + "                   " + totalMarks + "            " + sMark1 + "  " + sMark1 +"% <br/>" );
// document.writeln(subject3 + "                   " + totalMarks + "            " + sMark3 + "  " + sMark3 +"% <br/>" );
// document.writeln(subject2 + "                   " + totalMarks + "            " + sMark2 + "  " + sMark2 +"% <br/>" );
// document.writeln("  "+"     " + allTotal + "      " + obtainMarks + "      "+ result.toFixed(2));


///////////// Assignment 9  /////////////

// var cityName = prompt("Enter your city Name here");

// if(cityName === "Karachi"){
//     alert("Wellcome to City of Lights");
// }
// else{
//     alert("Wellcome to " + cityName);
// }

// var userGen = prompt("Enter your gender here!");

// if(userGen === "Male"){
//     alert("Good Morning Sir!")
// }
// else if (userGen === "Female"){
//     alert("Good Morning Ma'am ");
// }
// else{
//     alert("Please Enter a valid Gender!");
// }

// var tSignal = prompt("Enter a Trafic Signal as shown on the road!");

// if(tSignal === "Red"){
//     document.writeln("Must Stop");
// }
// else if (tSignal === "Yellow"){
//     document.writeln("Ready to move")
// }
// else if (tSignal === "Green"){
//     document.writeln("Move Now")
// }else{
//     document.writeln("Invalid Signals");
// }

// var fuel = +prompt("Enter your fuel as shown on your car");

// if(fuel < 0.25){
//     document.writeln("Please Refill the fuel in your car");
// }

// var a = 4;
// if (++a === 5){
// alert("given condition for variable a is true");
// }

// var b = 82;
// if (b++ === 83){
// alert("given condition for variable b is true");
// }   

// var c = 12;
// if (c++ === 13){
// alert("condition 1 is true");
// }

// if (c === 13){
// alert("condition 2 is true");
// }

// if (++c < 14){
// alert("condition 3 is true");
// }
// if(c === 14){
// alert("condition 4 is true");
// }

//  var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost){
// alert("The cost equals");
// }

// if (true){
// alert("True");
// }
// if (false){
// alert("False");
// }

// if("car" < "cat"){
// alert("car is smaller than cat");
// }


// var obtainMarks = +prompt("Enter your Obtained Marks of Three Subjects");
// var totalMarks = 300;
// var percentage = (obtainMarks * 100)/totalMarks;
// document.writeln("<h2>Marks Sheet</h2>")
// document.writeln("Total Marks : " + totalMarks + "<br/>");
// document.writeln("Obtained Marks : " + obtainMarks+ "<br/>");
// document.writeln("Percentage : " + percentage.toFixed(2) + "<br/>");
// if(percentage >= 80){
//     document.writeln("Grade :" + " A-One" + "<br/>");
//     document.writeln("Remarks :" + " Excellent" + "<br/>");
// }
// else if(percentage >= 70){
//     document.writeln("Grade :" + " A" + "<br/>");
//     document.writeln("Remarks :" + " Good" + "<br/>");
// }
// else if(percentage >= 60){
//     document.writeln("Grade :" + "B" + "<br/>");
//     document.writeln("Remarks :" + " You Need to improve" + "<br/>");
// }else if(percentage < 60){
//     document.writeln("Grade :" + " Fail" + "<br/>");
//     document.writeln("Remarks :" + " Sorry" + "<br/>");
// }

// var secretNum = 7;
// var userGuess = +prompt("Guess the Secret Number!");

// if(userGuess === secretNum){
//     document.writeln("Bingo Correct Answer")
// }
// else if(secretNum === userGuess + 1){
//     document.writeln("Close enough to the correct answer")
// }
// else{
//     document.writeln("Tri Again");
// }

// var userNum = +prompt("Enter a number");
// if(userNum % 3 == 0 ){
//     document.writeln("Number is divided by 3");
// }

// var userPrompt = +prompt("Enter a number");

// if(userPrompt % 2 === 0){
//     document.writeln(userPrompt + " Even Number")
// }
// else{
//     document.writeln(userPrompt + " Odd Number")
// }

// var tem = +prompt("Enter Temperature here!");

// if(tem > 40){
// document.writeln("It is too hot outside.")
// }
// else if ( tem > 30){
//     document.writeln("The Weather today is Normal.")
// }else if ( tem > 20){
//     document.writeln("Today's Weather is Cool.")
// }else if (tem > 10 ){
//     document.writeln("OMG! Today's Weather is so Cool.")
// }


// var firstNum = +prompt("Enter First Number!"); 
// var operator = prompt("Enter sign here");
// var SecondNum = +prompt("Enter Second Number!"); 

// if(operator === "+"){
//     document.writeln(firstNum + SecondNum);
// }else if(operator === "-"){
//     document.writeln(firstNum - SecondNum);
// }else if(operator === "*"){
//     document.writeln(firstNum * SecondNum);
// }else if(operator === "/"){
//     document.writeln(firstNum / SecondNum);
// }else if(operator === "%"){
//     document.writeln(firstNum % SecondNum);
// }else{
//     document.writeln("Please Enter a valid Sign!");
// }


// var char = prompt("enter letter between (A to Z OR a to z) Number between (65 to 90 OR 97 to 122)");
// var charCharacterCode = char.charCodeAt(); // convert letter into unicode 
// var checkLetter = String.fromCharCode(char) ; // convert unicode into letter

// if(charCharacterCode >= 65 && charCharacterCode <= 90){
//     console.log("The given input is " + charCharacterCode);
//     console.log("The given input is UpperCase");
//     console.log("The given input is " + String.fromCharCode(charCharacterCode));
// }
// else if(charCharacterCode >= 97 && charCharacterCode <= 122){
//     console.log("The given input is " + charCharacterCode);
//     console.log("The given input is lowerCase");
//     console.log("The given input is " + String.fromCharCode(charCharacterCode));
// }
// else if(checkLetter >= "A" && checkLetter <= "Z"){
//     console.log("The given input is " + checkLetter);
//     console.log("The given input is UpperCase");
//     console.log("The given input " + checkLetter.charCodeAt());
// }
// else if(checkLetter >= "a" && checkLetter <= "z"){
//     console.log("The given input is " + checkLetter);
//     console.log("The given input is lowerCase");
//     console.log("The given input " + checkLetter.charCodeAt());
// }else{
//     console.log("Please Enter a Valid Option")
// }

// var integer1 = +prompt("Enter a number 1 here!","" );
// var integer2 = +prompt("Enter a number 2 here!","");

// if(integer1 == "" || integer2 == "" ){
//     console.log("Please Fill this input");
// }
// else if (integer1 > integer2){
//     console.log("Larger number is " + integer1);
// }else if (integer1 < integer2){
//     console.log("Smaller number is " + integer1);
// }else if(integer1 === integer2){
//     console.log("Both are equal " + integer1 + " = " + integer2);
// }

// var userNum = +prompt("Enter a number");
// if(userNum > 0 ){
//     console.log(userNum + " Positive");
// }
// else if(userNum < 0 ){
//     console.log(userNum + " Negative ");
// }
// else{
//     console.log(userNum + " Zero");
// }

// var userChar = prompt("Enter a Character which length is 1");
// var vowel = "aeiouAEIOU";
// if(vowel.includes(userChar)){
//     console.log( userChar + " is vowel letter");
// }
// else{
//     console.log(userChar + " is not vowel letter");
// }

// var password = "admin";
// var userPass = prompt("Enter your password");
// if(userPass == ""){
//     console.log("Please Enter Password");
// }
// else if(password === userPass){
// console.log("Correct! The password you entered matches the original password.");
// }
// else{
//     console.log("Incorrect password");
// }

// var greeting;
// var hour = 13;
// if (hour < 18) {
// greeting = "Good day";
// }
// else{
// greeting = "Good evening";
// }
// console.log(greeting);


// var time = +prompt("Entr time here");

// if(time >= 0 && time < 1200){
//     console.log("Good Morning!");
// }else if(time >= 1200 && time < 1700){
//     console.log("Good Afternoon!");
// }else if(time >= 1700 && time < 2100){
//     console.log("Good evening!");
// }else if(time >=2100 && time <= 2359){
//     console.log("Good Night");
// }
// else{
//     console.log("Invalid Time");
// }


// ////// chapter 9/10/////////////

// var arr = [];

// var arr2 = [{}];

// var fruits = ["Apple","Mango","Banana"];
// var number = [2,4,6,8,];
// var booleanArr = [true,false,true,true];
// var mixArr = ["Muhammad Yaseen" , 19 , true , undefined, null,];

// var arrQualification = ["SSC","HSC","BCS","BS","BCOM","MS","M.Phil.","PhD"];

// document.writeln("<h2>Qualification</h2>");
// document.writeln(arrQualification );

// var std = ["Yaseen","Ali","Hassan"];
// var score = [480 , 380 , 330];
// var total = 500;

// document.writeln("Score of " , std[0] , " is " , score[0],". Percentage; " + (score[0]*100)/total,"% <br/>");
// document.writeln("Score of " , std[1] , " is " , score[1],". Percentage; " + (score[1]*100)/total,"% <br/>");
// document.writeln("Score of " , std[2] , " is " , score[2],". Percentage; " + (score[2]*100)/total,"%");

// var colorName = ["red","blue","green","yellow","orange"];
// console.log(colorName);

// var addColor = prompt("Which color you want to add at the begning of the Array");
// colorName.unshift(addColor); // unshift add karta hai start of the array
// console.log(colorName);
// var addColorEnd = prompt("Which Color u want to add at the end of the array");
// colorName.push(addColorEnd);
// console.log(colorName);
// var add1ColorBeg = prompt("Which 1 color You want to add at the begning of the array");
// var add2ColorBeg = prompt("Which 2 color You want to add at the begning of the array");
// colorName.unshift(add1ColorBeg,add2ColorBeg);
// console.log(colorName);
// colorName.shift()
// console.log(colorName);
// colorName.pop

// console.log(colorName);
// var addindexColor = +prompt("Enter in which index u want to add Color");
// var addColorName = prompt("Enter Color name");
// colorName.splice(addindexColor,0,addColorName);
// console.log(colorName);

// var delIndexColor = +prompt("At Which index u want to delete Color");
// var delCount = +prompt("How many Color u want to delete");
// colorName.splice(delIndexColor,)
// console.log(colorName);


// var arr = [320,230,480,120];
// console.log(arr);
// arr.sort();
// console.log(arr);

// var citiesName = ["Karachi","Lohore","Islamabad","Peshawar","Quetta"];
//  var slice = citiesName.slice(2,4);
//  console.log(slice);
 
// var array = ["This","is","my","cat"]
// var join = array.join(" ")
// console.log(join);


// var arr = ["keyboard","mouse","Printer","monitor"];
// document.writeln("<b>Devices: <br/>",arr.join(", ") ,"</b><br/>");

// document.writeln("<b>out:</b> <br/>", arr.shift(),"<br/>");
// document.writeln("<b>out:</b> <br/>", arr.shift(),"<br/>");
// document.writeln("<b>out:</b> <br/>", arr.shift(),"<br/>");
// document.writeln("<b>out:</b> <br/>", arr.shift(),"<br/>");



// var arr = ["keyboard","mouse","Printer","monitor"];
// document.writeln("<b>Devices: <br/>",arr.join(", ") ,"</b><br/>");

// document.writeln("<b>out:</b> <br/>", arr.pop(),"<br/>");
// document.writeln("<b>out:</b> <br/>", arr.pop(),"<br/>");
// document.writeln("<b>out:</b> <br/>", arr.pop(),"<br/>");
// document.writeln("<b>out:</b> <br/>", arr.pop(),"<br/>");



// var phoneCompany = ["Apple","Samsung","Motorola","Nokia","Sony","Haier"];
// document.writeln("<select name='PhoneManufactor' id='phone'>,<option selected disabled >Select your phone:</option>,<option value='Apple'>"+phoneCompany.shift()+"</option>,<option value='Samsung'>"+phoneCompany.shift()+"</option>,<option value='Motorola'>"+phoneCompany.shift()+"</option>,<option value='Nokia'>"+phoneCompany.shift()+"</option>, <option value='sony'>"+phoneCompany.shift()+"</option>,<option value='Haier'>"+phoneCompany.shift()+"</option></select>");
// var brands = ["Apple","Samsung","Motorola","Nokia","Sony","Haier"];
        
// document.writeln("<select name='phone'><option selected disabled>Select Phones</option>,<option value='Apple'>",brands.shift() ,"</option>","<option value='Apple'>",brands.shift() ,"</option>","<option value='Apple'>",brands.shift() ,"</option>","<option value='Apple'>",brands.shift() ,"</option>","<option value='Apple'>",brands.shift() ,"</option>","<option value='Apple'>",brands.shift() ,"</option>","</select>")

/////////Task 1 //////////

// var arr = [[]];

// var array = [[0,1,2,3],[1,0,1,2],[2,1,0,1]];
// console.log(array);

// for(var i = 0; i <= 10; i++){
//     console.log(i);
// }

// var tableNum = +prompt("Enter a table Number");
// var tableCount = +prompt("Enter a table Count Number");
// for(var i = tableNum; i <= tableNum; i++ ){
//     for(j=1; j <= tableCount; j++){
//         console.log(i + " x " + j + " = " + i*j);
//     }
// }

// var fruits = ["Apple","Mango","Banana","Orange","strawberry"];
// for(var i = 0; i < fruits.length; i++){
//     document.writeln(fruits[i] , "<br/>" ,"Element at index " + i , " is ",fruits[i] , "<br/>");
// }

/// task 6 /// 
// a) Counting 

// document.writeln("<h3>Counting</h3>");
// for(var i = 1; i <= 15; i++){
//     document.writeln(i);
// }
// document.writeln("<h3>Reverse Counting</h3>");
// for(var i = 10; i >= 1; i--){
//     document.writeln(i);
// }
// document.writeln("<h3>Even</h3>");

// for(var i = 0; i <= 20; i++){
//     if(i % 2 === 0){
//         document.writeln(i)
//     }
// }

// document.writeln("<h3>Odd</h3>");

// for(var i = 0; i <= 20; i++){
//     if(i % 2 !== 0){
//         document.writeln(i)
//     }
// }
// document.writeln("<h3>Series</h3>");

// for(var i = 2; i <= 20; i++){
//     if(i % 2 === 0){
//         document.writeln(i+"k")
//     }
// }

/// task 7 ///////

// var items = ["cake", "apple pie", "cookie", "chips", "patties"]
// var userSerch = prompt("Wellcome to yaseen bakery what do u want to order Sir/Ma'am?")
// var flag = false;

// for(var i =0; i < items.length; i++){
//     if(userSerch === items[i]){
//         // document.writeln(userSerch + " is available at index ", i , " in our Bakery");
//         flag = true;
//         break;
//     }
// }
// if(flag){
//         document.writeln(userSerch + " is available at index ", i , " in our Bakery");
// }else{
//     document.writeln("We are sorry. ", userSerch ," is not available in our bakery");
// }
//      TASK NO 8

// var numbers = [24,53,78,91,12];
// var largeNumber = numbers[0];

// document.writeln("<b>Array items: </b> ",numbers , "<br/>")

// for(var i = 0; i < numbers.length; i++){
//     if(numbers[i] > largeNumber){
//         largeNumber = numbers[i];
//     }
// }
// document.writeln("<b> Large Number is " , largeNumber , "</b>");


//      TASK NO 9

// var numbers = [23,53,78,91,12];
// var smallNumber = numbers[0];

// document.writeln("<b>Array items: </b> ",numbers , "<br/>")

// for(var i = 0; i < numbers.length; i++){
//     if(numbers[i] < smallNumber){
//         smallNumber = numbers[i];
//     }
// }
// document.writeln("<b> Small number is " , smallNumber , " </b>");


//      TASK NO 10

// for(var i = 1; i <= 100; i++){
//     if(i % 5 === 0){
//         document.writeln(i + ", ");
//     }
// }