function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function learnMore() {
  scrollToSection('about');
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  Swal.fire({
    title: "Message Sent!",
    text: "Thank you for contacting Sri Sunrise Services!",
    icon: "success"
  });
  this.reset();
});
// Phone popup
document.querySelector('.contact-info.phone').addEventListener('click', () => {
  Swal.fire({
    title: 'Call Us',
    html: '<strong>Phone Number:</strong> <br>9866924494',
    icon: 'info',
    confirmButtonText: 'Close',
    showClass: { popup: 'animate__animated animate__fadeInDown' },
    hideClass: { popup: 'animate__animated animate__fadeOutUp' }
  });
});

// Email popup
document.querySelector('.contact-info.email').addEventListener('click', () => {
  Swal.fire({
    title: 'Email Us',
    html: '<strong>Email Address:</strong> <br>srisunriseservices@gmail.com',
    icon: 'info',
    confirmButtonText: 'Close',
    showClass: { popup: 'animate__animated animate__fadeInDown' },
    hideClass: { popup: 'animate__animated animate__fadeOutUp' }
  });
})


