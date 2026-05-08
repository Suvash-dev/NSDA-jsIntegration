
const actionBtn = document.getElementById('action-btn');
const statusText = document.getElementById('status-text');

actionBtn.addEventListener('click', function() {
    
    
    statusText.innerHTML = "Success! JavaScript is integrated and executing.";
    statusText.style.color = "#4fd1c5"; 
    
   
    alert("JavaScript functional test passed!");
});