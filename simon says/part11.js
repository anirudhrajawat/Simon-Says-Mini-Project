//------------Event Bubbing--------
// let div = document.querySelector("div");
// let ul= document.querySelector("ul");
// let lis = document.querySelectorAll("li");

// div.addEventListener("click",function(){
//     console.log("DIV clicked!");
// });
// ul.addEventListener("click",function(event){
//     event.stopPropagation(); // Prevent event from bubbling up
//     console.log("UL clicked!");
// });
// for(li of lis){
//     li.addEventListener("click",function(){
//         console.log("LI clicked!");
//     });
// }

//so,event bubbling is the phenomenon where the event is first captured and handled by the innermost element and then propagated to outer elements. In this case, when we click on a list item, the event is first handled by the list item, then the unordered list, and finally the div.
//to prevent this, we can use event.stopPropagation() method. This method stops the event from bubbling up to the parent elements. used above


//------Activity-----------------
// let btn = document.querySelector("button");
// let ul= document.querySelector("ul");
// let inp = document.querySelector("input");

// btn.addEventListener("click",function(){
//     // console.log(inp.value);
//     // inp.value="";//to clear the input field after clicking the button
//     let item = document.createElement("li");//to create a new list item
//     item.innerText = inp.value;

//     let delBtn = document.createElement("button");//to create a delete button
//     delBtn.innerText = "Delete";//to add text to the delete button
//     delBtn.classList.add("delete");//to add a class to the delete button

//     ul.appendChild(item);
//     inp.value="";
// });

// let delBtns = document.querySelectorAll(".delete");
// for(delBtn of delBtns){
//     delBtn.addEventListener("click",function(){
//         this.parentElement.remove();//to remove the parent element of the delete button.parentElement is the li element in this case.
//     });
// }//but this will not work for the newly created delete buttons because they are not present in the DOM when the event listener is added. To fix this, we can use event delegation. We can add the event listener to the ul element and check if the target of the event is a delete button. If it is, we can remove the parent element of the delete button.

//-----------------Event Delegation-----------------
//when a child element is clicked, the event bubbles up to the parent element. We can use this to our advantage by adding the event listener to the parent element and checking if the target of the event is a child element that we want to handle.

//at above we added the event listener to the delete buttons, but this will not work for the newly created delete buttons because they are not present in the DOM when the event listener is added.
// let delBtns = document.querySelectorAll(".delete");
// for(delBtn of delBtns){
//     delBtn.addEventListener("click",function(){
//         this.parentElement.remove();
//     });
// }

//to fix this, we can declare an event listener to the ul which is the parent element of the delete button. When the delete button is clicked, the event bubbles up to the li element and we can check if the target of the event is a delete button. If it is, we can remove the parent element of the delete button.
// let btn = document.querySelector("button");
// let ul= document.querySelector("ul");
// let inp = document.querySelector("input");

// btn.addEventListener("click",function(){
//     let item = document.createElement("li");
//     item.innerText = inp.value;

//     let delBtn = document.createElement("button");
//     delBtn.innerText = "Delete";
//     delBtn.classList.add("delete");

//     item.appendChild(delBtn);//to add the delete button to the list item
//     ul.appendChild(item);
//     inp.value="";
// });
// ul.addEventListener("click",function(event){
//     if(event.target.nodeName === "BUTTON"){//nodeName is a property of the event.target object that returns the name of the element that was clicked. In this case, we are checking if the element that was clicked is a button.os "eat","sleep","code" are also buttons but we only want to remove the list item when the delete button is clicked.
//         let listItem = event.target.parentElement;
//         listItem.remove();
//         console.log("List item removed!");
//     }
// });

//--------simon says Game---------
let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keydown", function () {
    if (started == false) {
        console.log("game is started");
        started = true;

        levelUp();
    }
});

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);
}

function levelUp() {
    userSeq = []; // reset user's clicks for the new round
    level++;
    h2.innerText = `level ${level}`;

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);// suppose randColor = "yellow"; so `.${randColor}` becomes ".yellow" and document.querySelector(".yellow"); finds the HTML element having <button class="yellow"></button> So now randbtn contains the actual button element.
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

function checkAns() {
    //console.log("curr level:",level);
    let idx = userSeq.length - 1;

    if (userSeq[idx] == gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game Over ! your score was <b>${level}</b> <br> Press any key to start.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function () {
            document.querySelector("body").style.color = "white";
            document.querySelector("body").style.backgroundColor = "";
        }, 150);
        reset();
    }
}

function btnPress() {
    let btn = this; //this is diffrent btn and same as above ,bcz it declared in an seprate function
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}