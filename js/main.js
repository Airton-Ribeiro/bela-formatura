/* Número do WhatsApp que recebe as confirmações: só dígitos, com 55 + DDD. Ex.: 5581999999999 */
var WHATSAPP = "5581985962422";
var nome = document.getElementById("nome"), acomp = document.getElementById("acomp"),
    go = document.getElementById("go"), err = document.getElementById("err");
function msg(){
  var n = nome.value.trim(), a = parseInt(acomp.value, 10) || 0;
  var t = "Olá, Maria Isabela! Estou confirmando minha presença (22/02/2027).\n\nNome: " + n + "\nVou: " + ondeTxt() + "\nAcompanhantes: " + a + nomesTxt();
  return t;
}
var nomesBox = document.getElementById("acomp-nomes");
function buildNames(){
  var n = parseInt(acomp.value, 10) || 0;
  while (nomesBox.children.length > n) nomesBox.lastChild.remove();
  for (var i = nomesBox.children.length; i < n; i++){
    var wrap = document.createElement("div"); wrap.className = "field";
    var lb = document.createElement("label"); lb.htmlFor = "ac-" + (i + 1);
    lb.textContent = "Nome do acompanhante " + (i + 1) + " (opcional)";
    var inp = document.createElement("input"); inp.type = "text"; inp.id = "ac-" + (i + 1);
    inp.placeholder = "Nome e sobrenome"; inp.addEventListener("input", refresh);
    wrap.appendChild(lb); wrap.appendChild(inp); nomesBox.appendChild(wrap);
  }
}
function ondeTxt(){
  var s = document.getElementById("onde");
  return s.options[s.selectedIndex].textContent;
}
function nomesTxt(){
  var out = "", inputs = nomesBox.querySelectorAll("input");
  for (var i = 0; i < inputs.length; i++){
    var v = inputs[i].value.trim();
    if (v) out += "\n" + (i + 1) + ". " + v;
  }
  return out;
}
function refresh(){
  var ok = nome.value.trim().length >= 2;
  go.setAttribute("aria-disabled", ok ? "false" : "true");
  go.href = ok ? "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg()) : "#confirmar";
  if (ok) err.textContent = "";
}
nome.addEventListener("input", refresh);
acomp.addEventListener("change", function(){ buildNames(); refresh(); });
document.getElementById("onde").addEventListener("change", refresh);
go.addEventListener("click", function(e){
  if (go.getAttribute("aria-disabled") === "true"){
    e.preventDefault();
    err.textContent = "Escreva seu nome para confirmar.";
    nome.focus();
  }
});
document.getElementById("form").addEventListener("submit", function(e){ e.preventDefault(); });
refresh();
