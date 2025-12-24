const  ground= document.querySelector('.ground');
const speed =30;
const changePx= 1;
const width =30;

var members
var checkpoints
var food
var mover
var pendingMembers

start()

function  start(){
    ground.innerHTML= null
    members = []
    food = null
    pendingMembers = false
    addMember(0,10,'right')
    makeMover()
}

function addMember(left , top , direction , lastEL = null){

    var newMember = document.createElement("div");
    newMember.classList.add('member')
    newMember.style.top= `${top}px`
    newMember.style.left = `${left}px`
    ground.appendChild(newMember)
    // newMember.push({
        members.push({
        el:newMember,
        direction:direction,
        top:top,
        left:left,
        isHead:lastEL===null,
        checkpoints:[] ,
        parent:lastEL
       })
}

function  makeMover(){
    mover = setInterval(function(){
        for(var i=0;i<members.length;i++){
            move(members[i],i)
        }
    },speed)
}

function move(el,index){
    var top=el.top
    var left =el.left

    // if(el.direction ==="top"){}
    // else if(el.direction === "left"){}
    // else if (el.direction ==="right"){}
    // else if (el.direction === "bottom"){}

    switch(el.direction){
        case "top":
            top -= changePx
            break
        case "left":
            left -=changePx
            break
            
        case "right":
            left +=changePx
            break
            
        case "bottom":
            top +=changePx    
            break
    }


    if (left >= ground.offsetWidth){
        left =0
    }  else if(left <= -width){
        left = ground.offsetWidth

    }

    if(top >= ground.offsetHeight){
        top = 0
    } else if (top <= -width){
        top = ground.offsetHeight
    }

    el.top = top
    el.left = left

    el.el.style.left = `${left}px`
    el.el.style.top = `${top}px`

}

function makeFood(){

}

function gameOver(){


}




//    کنترل  کردن   حرکات و قطعات  مار   با   دکمه های  بالا  وپایین  و راست  وچپ
document.addEventListener("keydown", function (e) {
    if (!members.length) return;

    const head = members[0];

    switch (e.key) {
        case "ArrowUp":
            if (head.direction !== "bottom")
                head.direction = "top";
            break;

        case "ArrowDown":
            if (head.direction !== "top")
                head.direction = "bottom";
            break;

        case "ArrowLeft":
            if (head.direction !== "right")
                head.direction = "left";
            break;

        case "ArrowRight":
            if (head.direction !== "left")
                head.direction = "right";
            break;
    }
});


