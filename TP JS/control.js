let clients = [
  {
    id: 1,
    nom: "Bennani",
    prenom: "Sara",
    ville: "Settat",
    commandes: [
      {
        id: 101,
        date: "2026-04-10",
        produits: [
          { id: 1, libelle: "Clavier", prix: 120, quantite: 2 },
          { id: 2, libelle: "Souris", prix: 80, quantite: 1 }
        ],
        payee: true
      },
      {
        id: 102,
        date: "2026-04-15",
        produits: [
          { id: 3, libelle: "Ecran", prix: 950, quantite: 1 }
        ],
        payee: false
      }
    ]
  },
  {
    id: 2,
    nom: "Radi",
    prenom: "Hamza",
    ville: "Casablanca",
    commandes: [
      {
        id: 103,
        date: "2026-04-11",
        produits: [
          { id: 4, libelle: "Casque", prix: 200, quantite: 1 },
          { id: 5, libelle: "Webcam", prix: 300, quantite: 1 }
        ],
        payee: true
      }
    ]
  },
  {
    id: 3,
    nom: "Khalidi",
    prenom: "Khadija",
    ville: "Rabat",
    commandes: [
      {
        id: 104,
        date: "2026-04-09",
        produits: [
          { id: 6, libelle: "Imprimante", prix: 1200, quantite: 1 }
        ],
        payee: false
      }
    ]
  }
];