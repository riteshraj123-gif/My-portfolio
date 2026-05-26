const navbtn = document.querySelectorAll(".a-btns");
const sections = document.querySelectorAll("section");

let isnavClicked = false;
selectToBtn();

window.addEventListener("scroll", () => {
  if(isnavClicked)return;
  let currentsection = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHieght = section.clientHeight;
    if (scrollY >= sectionTop - 90) {
      currentsection = section.getAttribute("id");
      
    }
  });
  navbtn.forEach(link => {
    link.classList.remove("active");

    if(link.getAttribute("href") == `#${currentsection}`) {
      link.classList.add("active");
   
  
    }
  });

});
function selectToBtn() {
  navbtn.forEach(link => {
    
    link.addEventListener("click", () => {
      isnavClicked = true;
        
      navbtn.forEach(item => {
        item.classList.remove("active");
      });

      link.classList.add("active");
      setTimeout(() => {
        isnavClicked = false;
      },800);
    });
  });
}
const hidden = document.querySelectorAll(".hidden");
const observer = new IntersectionObserver((entries)=>{
  entries.forEach((entry)=>{
    if(entry.isIntersecting){
      entry.target.classList.add("show");
      
    }else{
      entry.target.classList.remove("show");
    }
  });
},{
  threshold:0.5
});
hidden.forEach((el)=>{
  observer.observe(el);
});
// EmailJS ko initialize karein
emailjs.init({ publicKey: "zF4IoeV79WEO9oYwV" });

// Form element ko select karein (Aapke page par jo pehla form hai)
const contactForm = document.querySelector("form");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault(); // Page refresh rokne ke liye

  // Form ke saare inputs se unki value nikal rahe hain
  const formData = {
    from_name: contactForm.querySelector('input[type="text"]').value,
    user_email: contactForm.querySelector('input[type="email"]').value,
    subject: contactForm.querySelectorAll('input[type="text"]')[1].value, // Dusra text input
    message: contactForm.querySelector('textarea').value
  };

  // 'sendForm' ki jagah seedhe 'send' ka use karein (Isse 404 error kabhi nahi aayega)
  emailjs.send(
    "service_fghsb6s", 
    "template_3a8vf9j", 
    formData
  )
  .then(() => {
    alert("Message sent Successfully! 👍");
    contactForm.reset(); // Form clear karne ke liye
  })
  .catch((error) => {
    alert("Failed to send Message. Error: " + JSON.stringify(error));
    console.error("EmailJS Error:", error);
  });
});
//using for button link
function openlink(link){
  window.open(link,"_blank"); 
}