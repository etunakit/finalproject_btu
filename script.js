function scrollToQuiz(){
document.getElementById("quiz").scrollIntoView({
behavior:"smooth"
});
}

function showResult(){

let name = document.getElementById("name").value;

let it = 0;
let design = 0;
let marketing = 0;
let doctor = 0;
let finance = 0;

let q1 = document.getElementById("q1").value;
let q2 = document.getElementById("q2").value;
let q3 = document.getElementById("q3").value;
let q4 = document.getElementById("q4").value;
let q5 = document.getElementById("q5").value;

if(q1 === "it"){
it++;
}

if(q2 === "design"){
design++;
}

if(q3 === "marketing"){
marketing++;
}

if(q4 === "doctor"){
doctor++;
}

if(q5 === "finance"){
finance++;
}

let result = "";
let max = Math.max(it,design,marketing,doctor,finance);

if(max === it){
result = "💻 პროგრამისტი";
}
else if(max === design){
result = "🎨 გრაფიკული დიზაინერი";
}
else if(max === marketing){
result = "📈 მარკეტოლოგი";
}
else if(max === doctor){
result = "🩺 ექიმი";
}
else if(max === finance){
result = "💰 ფინანსისტი";
}

if(name === ""){
alert("შეიყვანე სახელი");
return;
}

document.getElementById("result").innerHTML =
`
<h3>${name}</h3>
<br>
შენთვის ყველაზე შესაფერისი პროფესიაა:
<br><br>
${result}
`;

localStorage.setItem("careerResult", result);
localStorage.setItem("studentName", name);

}

window.onload = function(){

let savedResult = localStorage.getItem("careerResult");
let savedName = localStorage.getItem("studentName");

if(savedResult && savedName){

document.getElementById("result").innerHTML =
`
<h3>${savedName}</h3>
<br>
ბოლო შენახული შედეგი:
<br><br>
${savedResult}
`;
}

}