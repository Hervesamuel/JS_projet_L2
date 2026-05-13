
// MESSAGE DE CONFIRMATION SUR L'AJOUT DE CLIENT
document.getElementById('btnAjouter').addEventListener('click', function (e) {
    e.preventDefault();
    if (verifierChampsObligatoires()) {
        // Code d'ajout ici
        alert('Client ajouté avec succès');
    }
});

// MESSAGE DE CONFIRMATION SUR LA MODIFICATION DE CLIENT

document.getElementById('btnModifier').addEventListener('click', function (e) {
    e.preventDefault();
    if (verifierChampsObligatoires()) {
        // Code de modification ici
        alert('Client modifié avec succès');
    }
});


 // FONCTION VALIDER LE CHAMPS NOM (sans caractères spéciaux)

 function verifierNom(event) {
      const regex = /^[a-zA-ZÀ-ÿ\s]+$/;
      if (!regex.test(event.key)) {
        event.preventDefault();
      }
    }


    // FONCTION VALIDER LE CHAMPS TELEPHONE  AU CHIFFRE UNIQUEMENT et  VERIFICATION DE NUMERO SI > 9 On ARRET LA SAISIE 

    function verifierTelephone(event) {
      if (!/\d/.test(event.key)) {
        event.preventDefault();
      }
      
    }
    
document.getElementById("telephone").addEventListener('input', function(event){
        if (event.target.value.length > 9) {
            event.target.value = event.target.value.slice(0, 9);
        }
    });


        // FONCTION DE VIDER LECHAMPS 

        function viderChamps(event){
            const nom = document.getElementById('nom').value.trim();
            const adresse = document.getElementById('adresse').value.trim();
            const telephone = document.getElementById('telephone').value.trim();
            
            if (nom === '' || adresse === '' || telephone === '') {
                return;
            }
        }

        //  FONCTON  CHARGER TABLEAU

    async function chargerClients() {
      const res = await fetch('/clients');
      const clients = await res.json();

      const tbody = document.querySelector('#tableClients tbody');
      tbody.innerHTML = '';
      clients.forEach(client => {
        tbody.innerHTML += `
          <tr>
            <td>${client.Id_Client}</td>
            <td>${client.Nom}</td>
            <td>${client.Adresse}</td>
            <td>${client.Telephone}</td>
            <td><button id='supprimer' onclick="supprimerClient(${client.Id_Client})">Supprimer</button> 
            <button id='selectionner' onclick="chargerPourModification(${client.Id_Client}, '${client.Nom}', '${client.Adresse}', '${client.Telephone}')">Selectionner</button></td>
            
          </tr>
        `;
      });
    }

    document.getElementById('formClient').addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const data = Object.fromEntries(formData.entries());

      await fetch('/ajouter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      e.target.reset();
      chargerClients();
    });

    // async function supprimerClient(id) {
    //   await fetch(`/clients/${id}`, { method: 'DELETE' });
    //   chargerClients();
    // }


                // BOUTTON AJOUT DU CLIENT


 document.getElementById('btnAjouter').addEventListener('click', function (e) {
      e.preventDefault();
      const nom = document.getElementById('nom').value;
      const adresse = document.getElementById('adresse').value;
      const telephone = document.getElementById('telephone').value;

      if (nom == '' || adresse == '' || telephone == '') {
        alert("Tous les champs sont obligatoir");
    } else {
        fetch('/ajouter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ nom, adresse, telephone })
      }).then(() => location.reload());
    }

      
    });



    // FONCTION DE SUPPRESSION AVEC CONFIRMATION DE MESSAGE (optionnel)

    function supprimerClient(id) {
        if(confirm("voulez-vous vraiment supprimer ce Client?"))
        {
      fetch('/supprimer/' + id, { method: 'DELETE' })
        .then(() => location.reload());
        }
}

             //AFFECTATION DES DONNEES DANS L'INPUT

function chargerPourModification(id, nom, adresse, telephone) {
    document.getElementById('idClient').value = id;
    document.getElementById('nom').value = nom;
    document.getElementById('adresse').value = adresse;
    document.getElementById('telephone').value = telephone;

    idClientAModifier = id;
    document.getElementById('btnModifier').disabled = false;
    document.getElementById('btnAjouter').disabled = true;
  }

            // MODIFICATION DES CLIENT

  document.getElementById('btnModifier').addEventListener('click', function (e) {
      e.preventDefault();
      if (!idClientAModifier) return;

      const nom = document.getElementById('nom').value;
      const adresse = document.getElementById('adresse').value;
      const telephone = document.getElementById('telephone').value;
    
      if (nom == '' || adresse == '' || telephone == '') {
        alert("Tous les champs sont obligatoir");
    } else {
        fetch('/modifier/' + idClientAModifier, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom, adresse, telephone })
      }).then(() => location.reload());
    }

      
    });


     //  Fonction pour recharger le tableau avec des données spécifiques

  function remplirTableau(data) {
    const tbody = document.getElementById('tableClients');
    tbody.innerHTML = ''; // Efface le contenu actuel

    data.forEach(client => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${client.Id_Client}</td>
        <td>${client.Nom}</td>
        <td>${client.Adresse}</td>
        <td>${client.Telephone}</td>
        <td>
          <button onclick="chargerPourModification(${client.Id_Client}, '${client.Nom}', '${client.Adresse}', '${client.Telephone}')">Modifier</button>
          <button onclick="supprimerClient(${client.Id_Client})">Supprimer</button>
        </td>
      `;
      tbody.appendChild(row);
    });
  }

     // Fonction appelée au chargement pour afficher tous les clients

  function chargerTousLesClients() {
    fetch('/clients')
      .then(res => res.json())
      .then(data => remplirTableau(data));
  }

  //  FOCTION  RECHERCHE DE CLIENT DANS LE TABLEAU

  function rechercherClient() {
    const input = document.getElementById("recherche").value.toLowerCase();
      const table = document.getElementById("tableClients");
      const rows = table.getElementsByTagName("tr");

      for (let i = 1; i < rows.length; i++) {
        const cells = rows[i].getElementsByTagName("td");
        let match = false;

        for (let j = 0; j < cells.length; j++) {
          const cellText = cells[j].textContent.toLowerCase();
          if (cellText.includes(input)) {
            match = true;
            break;
          }
        }

        rows[i].style.display = match ? "" : "none";
      }
    }




  // Charger tous les clients au début

  window.onload = function () {
    chargerTousLesClients();
  };

    window.onload = chargerClients;