let idAchatAModifier = null;

// Charger tous les achats
async function chargerAchats() {
    try {
        const res = await fetch('/tabacheter');
        const achats = await res.json();

        const tbody = document.querySelector('#tableAchats tbody');
        tbody.innerHTML = '';

        const seen = new Set(); // pour vérifier les doublons

        achats.forEach(acheter => {
            // clé unique pour chaque achat
            const key = `${acheter.NomClient}-${acheter.NomLogement}-${acheter.Date}-${acheter.Type_paem}`;

            if (!seen.has(key)) {
                seen.add(key);

                tbody.innerHTML += `
                    <tr>
                        <td>${acheter.Id_acheter}</td>
                        <td>${acheter.Type_paem}</td>
                        <td>${new Date(acheter.Date).toLocaleDateString()}</td>
                        <td>${acheter.NomClient}</td>
                        <td>${acheter.NomLogement}</td>
                        <td>
                            <button onclick="selectionnerAchat(${acheter.Id_acheter}, '${acheter.Type_paem}', '${acheter.Date}', '${acheter.Id_Client}', '${acheter.Id_log}')">Sélectionner</button>
                        </td>
                    </tr>
                `;
            }
        });
    } catch (err) {
        console.error("Erreur lors du chargement des achats :", err);
    }
}

// Bouton valider l'achat
document.getElementById('btnvalider').addEventListener('click', async function(e) {
    e.preventDefault();

    const type_paem = document.getElementById('type_paem').value;
    const date = document.getElementById('date').value;
    const Id_Client = document.getElementById('Id_Client').value;
    const Id_log = document.getElementById('Id_log').value;

    if (!type_paem || !date || !Id_Client || !Id_log) {
        alert("Tous les champs sont obligatoires !");
        return;
    }

    try {
        const res = await fetch('/validerAchat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({ type_paem, date, Id_Client, Id_log })
        });
        const data = await res.json();

        if (data.message === 'Achat validé !') {
            alert('Achat ajouté avec succès !');
            document.getElementById('date').value = '';
            chargerAchats();
        } else {
            alert("Erreur côté serveur : " + (data.message || "Non spécifiée"));
        }
    } catch (err) {
        console.error(err);
        alert("Erreur lors de l'ajout : " + err.message);
    }
});

// Sélectionner un achat pour modification
function selectionnerAchat(id, type_paem, date, Id_Client, Id_log) {
    idAchatAModifier = id;
    document.getElementById('type_paem').value = type_paem;
    document.getElementById('date').value = date;
    document.getElementById('Id_Client').value = Id_Client;
    document.getElementById('Id_log').value = Id_log;

    // Activer le bouton modification et désactiver ajout
    document.getElementById('btnmodification').disabled = false;
    document.getElementById('btnvalider').disabled = true;
}

// Bouton modification
document.getElementById('btnmodification').addEventListener('click', async function(e) {
    e.preventDefault();
    if (!idAchatAModifier) return;

    const type_paem = document.getElementById('type_paem').value;
    const date = document.getElementById('date').value;
    const Id_Client = document.getElementById('Id_Client').value;
    const Id_log = document.getElementById('Id_log').value;

    if (!type_paem || !date || !Id_Client || !Id_log) {
        alert("Tous les champs sont obligatoires !");
        return;
    }

    try {
        await fetch('/modifierlogement/' + idAchatAModifier, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type_paem, date, Id_Client, Id_log })
        });
        alert("Achat modifié avec succès !");
        idAchatAModifier = null;
        document.getElementById('btnmodification').disabled = true;
        document.getElementById('btnvalider').disabled = false;
        chargerAchats();
    } catch (err) {
        console.error(err);
        alert("Erreur lors de la modification : " + err.message);
    }
});

// Charger clients et logements
window.onload = () => {
    chargerAchats();

    fetch('/recuperationClient')
        .then(res => res.json())
        .then(clients => {
            const select = document.getElementById('Id_Client');
            select.innerHTML = '';
            clients.forEach(c => {
                const option = document.createElement('option');
                option.value = c.Id_Client;
                option.textContent = c.Nom;
                select.appendChild(option);
            });
        });

    fetch('/recupererlogement')
        .then(res => res.json())
        .then(logements => {
            const select = document.getElementById('Id_log');
            select.innerHTML = '';
            logements.forEach(l => {
                const option = document.createElement('option');
                option.value = l.Id_log;
                option.textContent = l.Nom;
                select.appendChild(option);
            });
        });
};
