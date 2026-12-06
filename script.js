
// JavaScript function
function showWelcome() {
    alert("Welcome to my Personal Portfolio!");
}

// jQuery functionality
$(document).ready(function() {

    // Change heading color when mouse enters
    $("h2").mouseenter(function() {
        $(this).css("color", "blue");
    });

    // Restore heading color when mouse leaves
    $("h2").mouseleave(function() {
        $(this).css("color", "#1e3a8a");
    });

    // Display message when a link is clicked
    $(".welcome-btn").click(function(event) {
        event.preventDefault();
        alert("Welcome! Explore my portfolio.");
    });

});
