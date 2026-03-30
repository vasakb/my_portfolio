
let nav_bar_cont=document.querySelector(".nav_bar");// nav_bar_cont = <div class="nav_bar"> </div>
nav_bar_cont.classList.add("show_nav_bar");

//after 1-second the hidden profile image should slowly come up from the bottom

function img_display(){
    let image_container=document.querySelector(".image");// image_container = <div class="image"> </div>
    setTimeout(()=>{
        image_container.classList.add("show_profile_img");
    },1000);
}

img_display();


//when we scroll our window the skills-box and the interest-box should appear slowly from the bottom

//here window=scren (window is nothing but screen)

window.addEventListener("scroll",()=>{
    let boxes=document.querySelectorAll(".hidden"); //boxes=[sk-b1,sk-b2,int-b1,int-b2]
    boxes.forEach(box=>{
        const dist_box_fromtop=box.getBoundingClientRect().top;
        const screenHeight=window.innerHeight;

        if(dist_box_fromtop<screenHeight-100){
            box.classList.add("show");
        }
        else{
            box.classList.remove("show");
        }
    })

})


//when the screen is scrolled the Contact_title should appear slowly from the bottom

window.addEventListener("scroll",()=>{
    let contac_title=document.querySelector(".contact_title");

    const dist_ct_fromtop=contac_title.getBoundingClientRect().top;
    const screenHeight=window.innerHeight;
    
    if(dist_ct_fromtop<screenHeight-100){
        contac_title.classList.add("show");
    }
    else{
        contac_title.classList.remove("show");
    }

})

//when the screen is scrolled name_sec,email-sec and the your message sec should appear smoothly from the bottom

window.addEventListener("scroll",()=>{
    let sections=document.querySelectorAll("#user_info"); //sections=[name_sec,emaic_sec,your_msg_sec]
    sections.forEach((sec)=>{
        const dist_sec_fromtop=sec.getBoundingClientRect().top; //distance betw sec and top-of-screen
        const secreenht=window.innerHeight;

        if(dist_sec_fromtop<secreenht-100){
            sec.classList.add("show");
        }
        else{
            sec.classList.remove("show");
        }
    })

})


//when the mouse enters the service box
//it should scale big by(1.1) and 
//whenn the mouse leaves the service box it should shrink by 1

let service_boxes=document.querySelectorAll(".service"); //service_boxes=[web-design(div),web-dev(div),graphics(div)]
service_boxes.forEach(serv_box => {
    //when the mouse enters the service box the service box should scale big
    serv_box.addEventListener("mouseenter",()=>{
        serv_box.style.transform="scale(1.05)";
        serv_box.style.transition="0.3s ease";
        serv_box.style.background="#2b2b2be6";
        
    })

    serv_box.addEventListener("mouseleave",()=>{
        serv_box.style.transform="scale(1)";
        serv_box.style.transition="0.3s ease";
        serv_box.style.background="none";
    })

});




