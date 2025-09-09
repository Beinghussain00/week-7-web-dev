// === Part 2: JavaScript Functions ===

// Example of global variable
let globalMessage = "Result calculated:";

// Function with parameters and return value
function addNumbers(a, b) {
  // Local scope variable
  let sum = a + b;
  return sum;
}

// Event listener for calculation
document.getElementById("calcBtn").addEventListener("click", function() {
  let n1 = parseFloat(document.getElementById("num1").value) || 0;
  let n2 = parseFloat(document.getElementById("num2").value) || 0;

  let result = addNumbers(n1, n2); // call function with params
  document.getElementById("result").textContent = `${globalMessage} ${result}`;
});

// === Part 3: Combining CSS + JS ===

// Reusable function to trigger an animation by toggling a class
function triggerAnimation(elementId, className) {
  const el = document.getElementById(elementId);
  el.classList.remove(className); // reset
  void el.offsetWidth; // reflow to restart animation
  el.classList.add(className);
}

// Add event listener for button
document.getElementById("animateBtn").addEventListener("click", function() {
  triggerAnimation("animateTarget", "animate"); // reusable function
});

// Fix: select correct element
document.getElementById("animateBtn").addEventListener("click", function() {
  document.querySelector(".trigger-box").classList.toggle("animate");
});
