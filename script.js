document.getElementById("myForm").addEventListener("submit", function (e) {
  e.preventDefault();

  emailjs.sendForm(
    "hello001",
    "template_zqz8801",
    this
  )
  .then(() => {
    alert("Submitted successfully ✅");
    this.reset();
  })
  .catch((err) => {
    alert("Error ❌");
    console.log(err);
  });
});
