//FONCTION AJOUT DE CLIENT

const { response } = require("express");

function ajouterClient(){
    const nom = document.getElementById("txtnom").value;
    const adresse = document.getElementById("txtadresse").value;
    const telephone = document.getElementById("txttel").value;

    fetch("/http://localhost:3000/ajouter", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({nom, adresse,telephone})
    })
    .then(response => response.text)
    .then(data => {
        alert(data);
        chargerClients();
    });

}
        //CHARGER TABLEAU CLIENTS


        function chargerClients(){
            fetch("/http://localhost:3000/clients")
            .then(res => res.json())
            .then(Clients => {
                const tbody = document.getElementById("tableClients").getElementsByTagName("tbody")[0];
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


        //MODIFFIER UN CLIENT
 function modifierClient(Id_Client){
        const nom = prompt("Nom:");
        const adresse = prompt("Adresse:");
        const telephone = prompt("Telephone:");

        fetch('modifier/${Id_Client}',{
            method : "PUT",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({nom, adresse, telephone})
        })
        .then(response => response.txt())
        .then(message => {
            alert(message);
            chargerClients();
        });
    }


        //SUPPRESSION DE CLIENT
    
        function supprimerClient(Id_Client){
            if(confirm("voulez-vous vraiment supprimer ce Client?"))
            {
               fetch('/supprimer/${Id_Client}', {
                method: "DELETE"
               }) 
            .then(response => response.txt())
            .then(message => {
                alert(message);
                chargerClients();       
            
            });
        }

    }

//  


    //CHANGER LA LISTE DES CLIENTS  AU DEMARAGE
    window.onload = chargerClients;