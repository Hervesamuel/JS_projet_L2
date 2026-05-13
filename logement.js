// FONCTION AJOUT DE LOGEMENT

const { response } = require("express");

function ajoutLogement(){
    const nom = document.getElementById(nom).value;
    const typelog = document.getElementById(typelog).value;
    const prix = document.getElementById(prix).value;
    const quantite = document.getElementById(quantite).value;
    const adresse = document.getElementById(adresse).value;

    fetch("/http://localhost:3000/ajouterlogement", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({nom, typelog, prix, quantite, adresse})
    })
    .then(response => response.text)
    .then(data => {
        alert(data);
        chargerLogements();
    });
}

        //  CHARGER TABLEAU LOGEMENT

function chargerLogements(){
        fetch("/http://localhost:3000/clients")
        .then(res => res.json())
        .then(Clients => {
            const tbody = document.getElementById("tableLogements").getElementsByTagName("tbody")[0];
            tbody.innerHTML = "";
            data.forEach(client => {
                const row = tbody.insertRow();
                row.insertCell(0).innerText = client.id_client;
                row.insertCell(1).innerText = client.nom;
                row.insertCell(2).innerText = client.adresse;
                row.insertCell(3).innerText = client.telephone;
                const actions = row.insertCell(4);
                actions.innerHTML = <button onclick = "modifierClient(${client.id_client})">Modifier</button> , <button onclick = "supprimerClient(${client.id_client})">Supprimer</button>;                });
        });
    }