class Evenement {
  constructor(titre, jour, debut, duree, image) {
    this.titre = titre;
    this.jour = jour;
    this.debut = debut;
    this.duree = duree;
    this.image = image;
  }

  heureFin() {
    const heures = Number(this.debut.slice(0, 2));
    const minutes = Number(this.debut.slice(3, 5));
    const total = heures * 60 + minutes + this.duree;

    let h = Math.floor(total / 60) % 24;
    let m = total % 60;
    if (h < 10) h = "0" + h;
    if (m < 10) m = "0" + m;

    return h + ":" + m;
  }

  carte() {
    return `
      <li class="carte">
        <img src="${this.image}" alt="${this.alt}">
        <div class="contenu">
          <p class="jour">${this.jour}</p>
          <h3>${this.titre}</h3>
          <p class="horaire">${this.debut} à ${this.heureFin()} (${this.duree} min)</p>
        </div>
      </li>`;
  }
}