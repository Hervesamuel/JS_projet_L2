document.getElementById('btnDeconnexion').addEventListener('click', function(e) {
    e.preventDefault(); // empêche la redirection immédiate
    const confirmer = confirm("Voulez-vous vraiment quitter l'application ?");
    if (confirmer) {
        window.location.href = 'login.html'; // redirection vers la page login
    }
});
