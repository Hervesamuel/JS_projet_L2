const express = require('express');
const mysql  = require('mysql2');
const cors = require('cors')
        //const bodyParser = require('body-parser');
const path = require('path')
const port = 3000;

const app  = express();
app.use(cors());

app.use(express.json());
        //app.use(bodyParser.urlencoded({ extended : false }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({extended: true}))

        //connexion à la base sql
const db = mysql.createConnection({
    host : 'localhost',
    user: 'root',
    password: '',
    database : 'gestion_immobilierjs'

});
db.connect (err => {
    if(err) throw err;
    console.log('Connecté à MySQL');

});


         //CLIENT 

         // SQL Ajouter client

app.post('/ajouter',(req , res) => {
    const {nom, adresse, telephone} = req.body;
    const sql = 'INSERT INTO Client(Nom , Adresse, Telephone) VALUES (? ,? ,?)';
    db.query(sql, [ nom , adresse, telephone ] , (err, result ) => {
        if(err)throw err;
        res.send('Client ajouter avec Succès !');
    });
}) ;

            // SQL Modification du Client

app.put('/modifier/:id' , (req , res) =>{
    const {nom, adresse, telephone} = req.body;
    const clientId =  req.params.id;
    const sql = "UPDATE Client SET Nom = ? , Adresse = ? , Telephone = ?  WHERE Id_Client = ? ";
    db.query(sql, [nom, adresse, telephone, clientId], (err, result) => {
        if(err) throw err;
        res.send(" Client modifier avec succès ");
    });

});

             // SQL Route pour supprimer un client
app.delete('/supprimer/:id', (req, res) => {
    db.query('DELETE FROM Client WHERE Id_Client = ?', [req.params.id], (err) => {
      if (err) return res.status(500).send(err);
      res.sendStatus(200);
    });
  });
 


         // Route pour récupérer les clients

app.get('/clients', (req, res) => {
    db.query('SELECT * FROM Client', (err, results) => {
      if (err) return res.status(500).send(err);
      res.json(results);
    });
  });


         // SQL DE RECHERCHE CLIENT

 app.get('/rechercher', (req, res) => {
            const nom = req.query.nom;
            const sql = 'SELECT * FROM Client WHERE Nom LIKE ?';
            db.query(sql, ['%' + nom + '%'], (err, results) => {
                if (err) {
                    console.error('Erreur SQL:', err);
                    return res.status(500).send('Erreur serveur');
                }
        
                // Vérifie si des résultats ont été trouvés
                if (results.length === 0) {
                    return res.status(404).send('Aucun client trouvé');
                }
        
                // Affiche les résultats au format JSON
                res.json(results);
            });
        });          




                    //TABLE  LOGEMENT

           //INSERTION DE LOGEMENT

app.post('/ajouterlogement', (req,res) => {
    const {nom, typelog, prix, quantite, adresse} = req.body;
 
    const sql = 'INSERT INTO Logement (Nom , Typelog, Prix, Quantite, Adresse) VALUES ( ?, ?, ?, ?, ?)';
    db.query(sql, [ nom, typelog, prix, quantite, adresse ] , (err, result ) => {
        if(err)throw err;
        res.send('Logement ajouter avec Succès !');
    });
}) ;


            // ROUTE POUR RECUPERER LES LOGEMENTS

app.get('/logements', (req, res) => {
    db.query('SELECT * FROM Logement', (err, results) =>{
        if (err) return res.status(500).send(err);
      res.json(results);

    });
});

            // SUPPRIMER LOGEMENT

app.delete('/supprimerlogement/:idlog', (req, res) => {
    db.query('DELETE FROM logement WHERE Id_log = ?', [req.params.idlog], (err) => {
      if (err) return res.status(500).send(err);
      res.sendStatus(200);
    });
  });



          // MODIFICATION DU LOGEMENT

app.put('/modifierlogement/:id', (req, res) => {
    const { id } = req.params;
    const { nom, typelog, prix, quantite, adresse } = req.body;
    const sql = 'UPDATE Logement SET Nom=?, Typelog=?, Prix=?, Quantite=?, Adresse=? WHERE Id_Log=?';
    db.query(sql, [nom, typelog, prix, quantite, adresse, id], (err, result) => {
        if (err) throw err;
        res.send('Logement modifié avec succès !');
    });
});


            // BARRE DE RECHERCHE DE LOGEMENT

app.get('/recherchelogement', (req, res) => {
    const nom = req.res.nom;
    const sql =  'SELECT * FROM Logement WHERE Nom LIKE ?';
    db.query(sql, ['%' + nom + '%'], (err, results) => {
      if (err) {
            console.error('Erreur SQL:', err);
            return res.status(500).send('Erreur serveur');
           }
  
           //Vérifier si des résultats ont été trouvés
           
           if (results.length === 0) {
                      return res.status(404).send('Aucun client trouvé');
                  }
  
          //Afficher les résultats au format JSON
          res.json(results);
    });
  
  });



         //TABLE ACHETER


        // ROUTE POUR RECUPERER LES ACHATS AVEC LES DETAILS DU CLIENT ET DU LOGEMENT


// app.get('/acheter', (req, res) => {
//     const sql = `
//         SELECT a.Id_acheter, a.Type_pement, a.Date, c.Nom AS NomClient, 
//                l.Nom AS NomLogement, l.Adresse, l.Prix, l.Quantite
//         FROM Acheter a
//         JOIN Client c ON a.Id_client = c.Id_client
//         JOIN Logement l ON a.Id_log = l.Id_log;
//     `;
//     db.query(sql, (err, results) => {
//         if (err) {
//             console.error('Erreur lors de la récupération des achats :', err);
//             return res.status(500).json({ message: 'Erreur du serveur' });
//         }
//         res.json(results);
//     });
// });



app.use(express.static(__dirname + '/public'));

  
          

app.get('/recupererlogement', (req, res) => {
    db.query('SELECT Id_log, Nom, Adresse ,Prix  FROM Logement', (err, results) =>{
        if (err) return res.status(500).send(err);
      res.json(results);

    });
});

// RECUPERATION DE CLIENT

app.get('/recuperationClient', (req, res) => {
    db.query('SELECT Id_Client, Nom  FROM Client', (err, results) =>{
        if (err) return res.status(500).send(err);
      res.json(results);

    });
});
            //VALIDATION(AJOUT) DE L'ACHAT

app.post('/validerAchat', (req,res) => {
    const { type_paem, date, Id_Client, Id_log } = req.body;
    const sql = 'INSERT INTO Acheter (Type_paem, Date, Id_Client, Id_log) VALUES (?, ?, ?, ?)';
    db.query(sql, [type_paem, date, Id_Client, Id_log], (err, result) => {
        if (err) throw err;
        res.send('Achat validé !');
    });
});

//MODIFICATION DE L'ACHAT 

// app.put('/modifierAchat/:id', (req, res) => {
//     const { id } = req.params;
//     const { type_paem, date, Id_Client, Id_log } = req.body;
//     const sql = 'UPDATE Acheter SET type_paem=?, date=?, Id_Client=?, Id_log=?, Id_log=? WHERE Id_acheter=?';
//     db.query(sql, [type_paem, date, Id_Client, Id_log, id], (err, result) => {
//         if (err) throw err;
//         res.send('Logement modifié avec succès !');
//     });         
// });


            // ROUTE DE RECUPERATION D'ACHAT

// app.get('/acheter', (req, res) => {
//     db.query('SELECT * FROM Acheter', (err, results) => {
//       if (err) return res.status(500).send(err);
//       res.json(results);
//     });
//   });

//   app.get('/tabacheter', (req, res) => {
//     const sql = `
//       SELECT 
//         Acheter.Id_acheter, 
//         Acheter.Type_paem, 
//         Acheter.Date, 
//         Client.Nom AS NomClient, 
//         Logement.Nom AS NomLogement
//       FROM Acheter
//       JOIN Client ON Acheter.Id_Client = Client.Id_Client
//       JOIN Logement ON Acheter.Id_log = Logement.Id_log
//     `;
  
//     db.query(sql, (err, results) => {
//       if (err) return res.status(500).send(err);
//       res.json(results);
//     });
//   });

//             //SUPPRESSION D'ACHAT

// app.delete('/supprimeracheter/:idacheter', (req, res) => {
//     db.query('DELETE FROM logement WHERE Id_acheter = ?', [req.params.idlog], (err) => {
//       if (err) return res.status(500).send(err);
//       res.sendStatus(200);
//     });
//   });


      // RECUPERATION DES DONNEES DANS L'ACHAT

 app.get('/tabacheter', (req, res) => {
        const sql = `
          SELECT 
            Acheter.Id_acheter, 
            Acheter.Type_paem, 
            Acheter.Date, 
            Client.Nom AS NomClient, 
            Logement.Nom AS NomLogement
          FROM Acheter
          JOIN Client ON Acheter.Id_Client = Client.Id_Client
          JOIN Logement ON Acheter.Id_log = Logement.Id_log
        `;
      
        db.query(sql, (err, results) => {
          if (err) return res.status(500).send(err);
          res.json(results);
          
 });
});
            



// //VALIDATION DE FACTURE

// app.post('/facture', (req,res) => {
//     const { type_paem, date, prix, id_client, cd_log } = req.body;
//     const sql = 'INSERT INTO facture (type_paement, date_facture, prix,id_client, Id_logement) VALUES (?, ?, ?, ?, ?)';
//     db.query(sql,[type_paem, date, prix, id_client, cd_log ], (err, result) =>{
//         if (err) throw err;
//         res.send('Achat Facture Valider !');
//     });
// });


// // Route GET : envoyer les données à facture.html
// app.get('/api/facture', (req, res) => {
//     if (factureData) {
//         res.json(factureData);
//     } else {
//         res.status(404).json({ error: 'Aucune facture enregistrée' });
//     }
// });



// POST facture : insérer et renvoyer ID
app.post('/facture', (req, res) => {
    const { type_paem, date, prix, id_client, cd_log } = req.body;
    if (!type_paem || !date || !prix || !id_client || !cd_log) {
        return res.status(400).send('Champs manquants');
    }

    const sql = 'INSERT INTO facture (type_paement, date_facture, prix, id_client, Id_logement) VALUES (?, ?, ?, ?, ?)';
    db.query(sql, [type_paem, date, prix, id_client, cd_log], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Erreur serveur');
        }
        res.json({ idFacture: result.insertId });
    });
});

// GET facture par ID avec jointures
app.get('/api/facture', (req, res) => {
    const sql = `
        SELECT f.id_facture, f.type_paement AS typePaiement, f.date_facture AS date,
               f.prix, c.Nom AS nomClient, l.Nom AS logement
        FROM facture f
        JOIN client c ON f.Id_client = c.Id_Client
        JOIN logement l ON f.Id_logement = l.Id_log
        ORDER BY f.id_facture DESC
        LIMIT 1
    `;
    db.query(sql, (err, results) => {
        if (err) {
            console.error("Erreur SQL:", err);
            return res.status(500).json({ error: "Erreur serveur" });
        }
        if (results.length === 0) {
            return res.json({});
        }
        res.json(results[0]);
    });
});

// ✅ Route pour récupérer la dernière facture
app.get('/api/facture', (req, res) => {
    const sql = `
        SELECT f.id_facture, f.type_paem AS typePaiement, f.date_facture AS date, 
               f.prix, c.Nom AS nomClient, l.Nom AS logement
        FROM facture f
        JOIN client c ON f.id_client = c.Id_Client
        JOIN logement l ON f.Id_logement = l.Id_log
        ORDER BY f.id_facture DESC
        LIMIT 1
    `;
    db.query(sql, (err, results) => {
        if (err) {
            console.error("Erreur SQL:", err);
            return res.status(500).json({ error: "Erreur serveur" });
        }
        if (results.length === 0) {
            return res.json({});
        }
        res.json(results[0]); // on retourne un seul objet facture
    });
});



            // ROUTE DE CONNECTION


app.post("/login", (req, res) => {
    const { email, mdp } = req.body;
  
    const sql = "SELECT * FROM Admin WHERE email = ? AND mdp = ?";
    db.query(sql, [email, mdp], (err, result) => {
      if(err){
        console.error(err);
        return res.json({ success: false, message: "Erreur serveur" });
      }
  
      if(result.length > 0){
        res.json({ success: true });
      } else {
        res.json({ success: false, message: "Email ou mot de passe incorrect" });
      }
    });
  });



        // STATISTIQUE RECUPERE L'ADRESSE LOGement


// Récupérer les données pour graphe par type de logement
app.get('/statistique/type', (req, res) => {
    const sql = `SELECT Typelog AS type, COUNT(*) AS total FROM Logement GROUP BY Typelog`;
    db.query(sql, (err, result) => {
        if(err) throw err;
        res.json(result);
    });
});

// Récupérer les données pour graphe par région (à partir de l'adresse)
app.get('/statistique/region', (req, res) => {
    const sql = `SELECT Adresse FROM Logement`;
    db.query(sql, (err, result) => {
        if(err) throw err;
        // Extraire la "région" depuis l'adresse et compter
        const compteRegion = {};
        result.forEach(item => {
            const parts = item.Adresse.split(',');
            const region = parts[parts.length - 1].trim();
            compteRegion[region] = (compteRegion[region] || 0) + 1;
        });
        const data = Object.keys(compteRegion).map(region => ({ adresse: region, total: compteRegion[region] }));
        res.json(data);
    });
});






//  Ici : route principale
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "admincnx.html"));
});

//Demarrage du client

 app.listen(port, () => {
         console.log('Client démarré sur http://localhost:3000');
            });