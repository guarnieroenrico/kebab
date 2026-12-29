// Avviso cookie: si mostra finché non lo chiudi
const avviso = document.getElementById('cookie');
let chiuso = false;

try {
    chiuso = localStorage.getItem('avvisoCookie') === 'ok';
} catch (e) {}

avviso.hidden = chiuso;

document.getElementById('cookie-ok').addEventListener('click', () => {
    avviso.hidden = true;
    try {
        localStorage.setItem('avvisoCookie', 'ok');
    } catch (e) {}
});