function showDetail(text){

    document.getElementById("popup").style.display = "block";

    document.getElementById("popupText").innerHTML = text;
}

function closePopup(){

    document.getElementById("popup").style.display = "none";
}

document.getElementById("designForm").addEventListener("submit", function(e){

    e.preventDefault();

    alert("Application Submitted Successfully!");
});