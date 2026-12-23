// O código secreto do link fica depois do # e não sai do navegador: ele é levado junto para o endereço novo.
var novo = "https://app.synqgestao.com.br" + (location.pathname.replace(/^\/galeria(?=\/|$)/, "") || "/") + location.search + location.hash;
location.replace(novo);
document.addEventListener("DOMContentLoaded", function () { document.getElementById("ir").href = novo; });
