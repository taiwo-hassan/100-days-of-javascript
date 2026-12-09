const prompt=require("prompt-sync")();
console.log("Menu");
let menu=0;
if( menu < 1 ){
number=Number(prompt("  \n  1. Phone Book \n 2.  Messages \n 3. Chats \n 4.Call register \n 5. Tones \n 6. Settings \n 7. Call Divert \n 8. Music \n 9. Games \n 10. Calculator \n 11. Reminders \n 12. Clocks \n 13. Profiles \n 14. Services \n 15. SIM sevices \n Enter from the above options  " ) );
if (number >=1 || number <15) {
switch (number) {
case 1 :
console.log("Phone Book");
phoneNumber =Number(prompt("\n  1. Search \n 2.  Sevice No.s \n 3. Add name \n 3a. Erase\n 3b. Edit  \n 3c. Copy \n 3d. Assign tone  \n 3e. Send b'card \n 4.Memory in use \n 5. Type of view \n 6. Memory status \n 7. Speed Dials  \n 8. Voice tags \n Enter from the above options"));

switch(phoneNumber) {
case 1 : search =Number(prompt("Search: Enter 1 for  saved numbers and 2 for names"));
       
        console.log(search);

              break;
case 2 : console.log("Services Nos \n service provider number : ");
voiceMail = 1111;
spn=311;
 sos=911;
emergency=112;
console.log(`voicemail = ${voiceMail}\nspn = ${spn}\nsos = ${sos}\nemergency=${emergency} `);
          break;

case 3 :name =prompt("Add name");
 savedNumber= name;
console.log(name);
areaCode=prompt("enter area code or country code");
add = '+';
code= add+ areaCode;
phoneNum=prompt("enter phone number");
phoneNumber1= code+ phoneNum;

console.log("phone number is "+  phoneNumber1);

 other=Number(prompt("Enter 1 to Erase number \n 2. Edit number \n 3.Copy \n 4. Assign tone\n 5. Send b'card"));
   if (other ==1 ) {
erase = " ";
phoneNumber1= erase ;
conosle.log("deleted");
}
    if (other ==3) {
 copied = " 0 ";
copied = phoneNumber1 ;
console.log("number copied"+ copied);
}

 if (other ==2) {newName =prompt("Edit\n Enter new name");
newName = name ;

console.log("new Name  : "+ newName);

edit =prompt("Press 1 to change number");
if (edit=='1') {newNumber =prompt("Enter new number");
newNumber=phoneNumber1;
console.log("new Number : "+ newNumber); }
}


if (other==4) {console.log("Assign tone");
 tone = Number(prompt("Select tone \n  1. Silent night \n 2. Starry stars \n3. perfect eyes \n4. from device " ));


if (tone<=3 ){console.log("Done "); }
if (tone == 4) {console.log("Storage full"); 
}
}


if (other==5) {console.log("Send b'card");

{console.log("******************");

console.log(`Name :${name} \n Phone number :${phoneNumber1}`); 

console.log("*******************"); 
}
}
  break;
  case 4 : console.log("Memory in use"); 
  memory = Number(prompt("Choose memory to use \n 1. phone storage \n 2. SIM card")); 
  if (memory==1) { 
 console.log("Phone storage selected");}
  else if  (memory==2){ console.log("SIM card selected");}
  else { console.log("invalid selction");}

  
  break ;
  
  case 5 : console.log("Type of View"); 
  display=Number(prompt("1. Display in vertical\n 2. Display in horizontal")); 
   if (display==1) { 
console.log("Change in progress...");}
  else if  (display==2){ console.log(" Change in progress...");}
  else { System.out.println("invalid selction");}


break;

 case 6: console.log("Memory Status "); 
 status= Number(prompt("1. View phone memory Status\n 2. View SIM memory status")); 
 if (status==1) { 
  console.log("phone memory Status \n 0/10");}
  
 else if  (status==2){ console.log(" SIM memory status\n 0/500");}
  else { console.log("invalid selction");}

break ;


case 7 : { console.log("Speed dials"); 
{  speed=Number(prompt("assign phone number to 2-9") );}
if (speed>=2 || speed <= 9) { 
{ console.log(speed+ "is assigned to number");}
}
}

break;

case 8 : console.log("Voice tags "); 
console.log("Voice tag remaining 0/8 ");
       
 record_= Number(prompt("press 1 to record voice tag \n 2. listen \n 3. change \n 4. delete"));
if (record_==1) {
console.log("Recording:- ....~.~.~.~.~.~.~....\n                                       ");}
else if (record_==4) {
console.log("Voice tag deleted");}

else if (record_==3) {
console.log("Change Voice tag ");
console.log("Recording:- ....~.~.~.~.~.~.~....\n                                       ");}

else if (record_==2) {
console.log("playing ....~.~.~.~.~.~.-0.5");}    
       }
       
       break; 

case 2 : console.log("Messages");
 message=Number(prompt("1.write and send Messages\n 2. Read Messages \n 3. view Saved Messsages \n 4. Picture messages \n  5. Messages setting\n Enter from above options "));
switch(message) {
case 1 : console.log("write and send Messages");
console.log("*****************");
writeMessage=prompt("Write message(click options to send)");
option = Number(prompt("Enter 1 for options or 0 to exit"));
if( option==1){
subMenu =Number(prompt(" Options\n ******\n1. Send\n2. Template \n3. insert smilley\n4.Send by set\n5. Save\n 5. Erase\n Enter from above Options " )); } 
switch(subMenu) {
case 1 : console.log(" Message sent ");
break;
case 2 : console.log(" Template");

       console.log("Select from template below");
       
       temp= "hello how are you " ;
      temp1= "i am close to home " ;
      temp2= "Wait a minute\n who are you" ;
       temp3= "Congratulations Man" ;
      
      template =prompt(`.temp :${temp}\n   temp1 : ${temp1} \n. temp2 :${temp2} \n .temp3 : ${temp3} `);
       
      break;
  case 3 : console.log("smilley inserted");
  break;
  
  case 4 :  console.log("Send by  set");
   console.log("Message centre number");
    console.log("2. Message sent as : \n E-mail\n Fax or paging");
     console.log("Message validity");
     break;
  case 5 :  console.log(" message Erased") ;
  break;
   }
    
 case 2 :  console.log("read message");
 break;
 case 3 :  console.log("Saved messages");
 break;
 case 4 :  console.log("Picture messages\n ni message");
 break;
 case 5 :  console.log("Message Settings");
 console.log("====Group settings=====\n ==========Common settings=======");
 break; 
 
 
 
 
 

}
case 3 : console.log("======Chat=======");
break;

case 4 : console.log("Call register");
console.log("Options \n1=====.Missed Calls=====\n2. ========Received Calls======\n 3.====== Dialled numbers=======\n4.=======Erase recent call list=======\n5.========= Show call durations========\n6.=======Call cost settings=========\n7.========Prepaid credits========== ");
 break;
 
 case 5 : console.log("========Tones========");
 

 console.log("========Messages alert Tones========");
 console.log("========Keypad Tones========");
console.log("========Warning Tones========");
console.log("========Vibrating alert========");
 
console.log("========Vibrating alert========");
console.log("========Screen Saver ========");
console.log("========Ringing Tones========");
 
 volume=Number(prompt("Enter 1 to set Ringing volume"));
 
 if (volume==1){
console.log("======Volume increased=====");}
console.log("========Incoming call alert========");
alert=Number(prompt("Options\n 1. Off\n2. On"));
 if (alert==1) {
 console.log("======== Call alert off========");}
 else if (alert==2) {console.log("========Call alert On========");}
 else 
 console.log("Invalid");
   break;
   
 case 6 : console.log("Settings");
setting= Number(prompt("=======Call settings===\n1.Automatic redial\n2.speed dialing\n3.call waiting options\n4.Own number sending\n5.Phone line in use\n6.Automatic answer\n7.===Phone settings===\n8.Languages\n9.Cell info display\n10.Welcome note\n11.Network selection\n12.Confirm SIM service actions\n13.====Securty settings====\n14.PIN code request\n15.Call barring service\n16.Fixed dialing\n17.Closed user group\n18.Security level\n19.Change access codes\n20=======Restore factory settings====\n***Enter any of the above numbers to see options***"));
 switch(setting) {
 case 2 :speed=Number(prompt("=====Speed dialling===\n Enter : 1. on \n2.off"));
 if (speed==1){console.log("==ON==");}
 else if(speed==2){console.log("==OFF==");}
 break;
 case 1 :case 3 :case 4:case 5: case 6 : case 7 : case 8 : case 9 : case 10 : case 11 : case 12 : case 13 : case 14 : case 15 : case 16 : case 17 : case 18 : case 19 : 
 case 20 :console.log("loading..");
 break;
}
 break;
 case 7 : divert=Number(prompt("======Call divert======\n ****Options****\n1. Divert when busy\nSelect :\n 1 to Activate \n2. Cancel"));
 if (divert==1) {
console.log("Activated");}
 else if (divert==2) {console.log("Cancelled");}
 else 
 {console.log("Invalid");}
 break;
 
 case 8 : console.log("Music");   
 musicOption=Number(prompt("Enter :\n1. Music\n2. Radio\n3.Track list"));
 if(musicOption==1){ song=Number(prompt("Turn music:\n1. On\n2.Off"));
 if(song==1) {console.log("****Music ON****");}
 else if (song==2) {console.log("****Music OFF****");}
 else {console.log("****INVALID****");} 
 }
 
 
 else if(musicOption==2){radio=Number(prompt("Turn Radio:\n1. On\n2.Off"));
 if(radio==1) {console.log("****Radio ON****");}
 else if (radio==2) {console.log("****Radio OFF****");}
 else {console.log("****INVALID****");}
 }
 
 
 else if(musicOption==3){console.log("Check Track List" );}
 
 else 
 {console.log("Invalid"); }
 
  break;
  
  
  case 9 :console.log("======Games====");
  game=Number(prompt("Play:\n1. Snake II\n2. Space Impact\n3. Batumi\n4. Pairs II\n5.Bumper\n 6. Game settings\nEnter number to see options")); 
  switch(game) {
  case 1:case 2 : case 3 : case 4 : case 5 : console.log("***play***");
  break;
  case 6 : console.log("======Game Settings===="); System.out.println("1. Sounds\n2. light\nvibration(Shakes)");
  break;}
  break;
  
  case 10 :console.log("======Calculator====");
  start=Number(prompt("Enter 1 to start calculating"));
  if (start==1) { 
  number1=Number(prompt("Enter first number to calclate  "));
  number2=Number(prompt("Enter second number to calclate"));
 
  
 operator =prompt("Enter operator");
  switch(operator){
  case '+' :  sum = number1 + number2 ;
  console.log(sum);
  break;
  case'-' :  subtract = number1 - number2 ;
    console.log(subtract);
    break;
    case'*' :  multiply = number1 * number2 ;
           console.log(multiply);
           break;
  case'/' : division = number1 / number2 ;
  console.log(division);
  default : 
  console.log("invalid");
  break;
  } 
  
  }
  
  case 11: console.log("====Reminder====");
 console.log("***Add New***\n***View all***");
  break;
  case 12  : console.log("====Clock====");
 console.log("1.Alarm clock\n2. Clock settings\n3.StopWatch\n4.Date setting\n5. Countdown timer\n6. Auto update of date and time ");
  break;
  case 13 : console.log("====Profiles===");
 console.log("1. Silent profile\n2. General profile");
  break;
  case 14 :
  console.log("===== WAP Services=====");
  console.log("1.Home\n2.BookMarks\n3.Settings\n4.Go to Address\n5. exit");
  break;
  case 15 : 
  console.log("======SIM services=====");
 console.log("Loading...");
  break;
  default :
  console.log("invalid");
  break;

}
}
}
