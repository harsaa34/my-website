function toggleDetails(index) {
  const details = document.querySelectorAll(".details");
  const display = details[index].style.display;
  details.forEach(d => d.style.display = "none");
  details[index].style.display = display === "block" ? "none" : "block";
}
document.getElementById("scroll-Btn").addEventListener("click", function () {
  document.getElementById("about").scrollIntoView({ behavior: "smooth" });
});



  function toggleChatbot() {
    const chatbot = document.getElementById("chatbotBox");
    chatbot.style.display = chatbot.style.display === "none" ? "block" : "none";
  }
