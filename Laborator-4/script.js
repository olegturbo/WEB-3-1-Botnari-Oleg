let fructe = ["Măr", "Pară", "Banana", "Portocală", "Kiwi"];
<<<<<<< HEAD
console.log("Lista:", fructe);
console.log("Primul element:", fructe[0]);
console.log("Ultimul element:", fructe[fructe.length - 1]);
console.log("Număr de elemente:", fructe.length);
=======
console.log(fructe);
console.log(fructe[0]);
console.log(fructe[fructe.length - 1]);
console.log(fructe.length);
>>>>>>> df05d38b8bc303b752a73a0a2a6bfb15d7dc2073

let orase = ["Chișinău", "Bălți", "Cahul"];
orase.push("Orhei");
orase.unshift("Soroca");
orase.pop();
orase.shift();
<<<<<<< HEAD
console.log("Lista finală de orașe:", orase);
=======
console.log(orase);
>>>>>>> df05d38b8bc303b752a73a0a2a6bfb15d7dc2073

let produse = ["Pâine", "Lapte", "Ouă"];

function afiseazaProduse() {
<<<<<<< HEAD
  const el = document.getElementById("listaProduse");
  el.textContent = produse.length === 0 ? "Lista este goală!" : produse.join(", ");
}

function citesteProdus() {
  const input = document.getElementById("produsInput");
  const valoare = input.value.trim();
  input.value = "";
  return valoare;
}

function adaugaSfarsit() {
  const p = citesteProdus();
  if (p === "") return;
  produse.push(p);
  afiseazaProduse();
}

function adaugaInceput() {
  const p = citesteProdus();
  if (p === "") return;
  produse.unshift(p);
  afiseazaProduse();
}

function stergePrimul() {
  produse.shift();
  afiseazaProduse();
}

function stergeUltimul() {
  produse.pop();
  afiseazaProduse();
=======
    const el = document.getElementById("listaProduse");
    el.textContent = produse.length === 0 ? "Lista este goală!" : produse.join(", ");
}

function citesteProdus() {
    const input = document.getElementById("produsInput");
    const valoare = input.value.trim();
    input.value = "";
    return valoare;
}

function adaugaSfarsit() {
    const p = citesteProdus();
    if (p === "") return;
    produse.push(p);
    afiseazaProduse();
}

function adaugaInceput() {
    const p = citesteProdus();
    if (p === "") return;
    produse.unshift(p);
    afiseazaProduse();
}

function stergePrimul() {
    produse.shift();
    afiseazaProduse();
}

function stergeUltimul() {
    produse.pop();
    afiseazaProduse();
>>>>>>> df05d38b8bc303b752a73a0a2a6bfb15d7dc2073
}

afiseazaProduse();

let elevi = [
<<<<<<< HEAD
  { nume: "Popescu Ana", varsta: 17, nota: 9 },
  { nume: "Rusu Mihai", varsta: 18, nota: 8 },
  { nume: "Ciobanu Maria", varsta: 17, nota: 10 }
];

function afiseazaElevi() {
  const catalog = document.getElementById("catalog");
  catalog.innerHTML = "";
  document.getElementById("numarElevi").textContent = "Număr de elevi: " + elevi.length;
  document.getElementById("mesajCatalog").textContent =
    elevi.length === 0 ? "Catalogul este gol!" : "";

  elevi.forEach(function (elev, index) {
    const div = document.createElement("div");
    div.className = "elev";
    div.append(
      (index + 1) + ". " + elev.nume,
      document.createElement("br"),
      "Vârsta: " + elev.varsta,
      document.createElement("br"),
      "Nota: " + elev.nota
    );
    catalog.appendChild(div);
  });
}

function adaugaElev() {
  const nume = document.getElementById("numeInput").value.trim();
  const varsta = Number(document.getElementById("varstaInput").value);
  const nota = Number(document.getElementById("notaInput").value);

  if (nume === "" || !varsta || !nota) {
    alert("Completează corect toate câmpurile!");
    return;
  }

  let elevNou = {
    nume: nume,
    varsta: varsta,
    nota: nota
  };
  elevi.push(elevNou);

  document.getElementById("numeInput").value = "";
  document.getElementById("varstaInput").value = "";
  document.getElementById("notaInput").value = "";
  afiseazaElevi();
}

function stergeElev() {
  const nume = document.getElementById("stergeInput").value.trim().toLowerCase();
  const gasit = elevi.find(e => e.nume.toLowerCase() === nume);

  if (!gasit) {
    alert("Elevul nu a fost găsit!");
    return;
  }
  const index = elevi.indexOf(gasit);
  elevi.splice(index, 1);

  document.getElementById("stergeInput").value = "";
  afiseazaElevi();
}

function cautaElev() {
  const nume = document.getElementById("cautaInput").value.trim().toLowerCase();
  const rez = document.getElementById("rezultatCautare");
  const gasit = elevi.find(e => e.nume.toLowerCase() === nume);

  if (gasit) {
    rez.innerText = "Elev găsit!\nNume: " + gasit.nume +
                    "\nVârsta: " + gasit.varsta +
                    "\nNota: " + gasit.nota;
    rez.style.whiteSpace = "pre-line";
  } else {
    rez.textContent = "Elevul nu a fost găsit!";
  }
=======
    { nume: "Popescu Ana", varsta: 17, nota: 9 },
    { nume: "Rusu Mihai", varsta: 18, nota: 8 },
    { nume: "Ciobanu Maria", varsta: 17, nota: 10 }
];

function afiseazaElevi() {
    const catalog = document.getElementById("catalog");
    catalog.innerHTML = "";
    document.getElementById("numarElevi").textContent = "Număr de elevi: " + elevi.length;
    document.getElementById("mesajCatalog").textContent =
        elevi.length === 0 ? "Catalogul este gol!" : "";

    elevi.forEach(function (elev, index) {
        const div = document.createElement("div");
        div.className = "elev";
        div.append(
            (index + 1) + ". " + elev.nume,
            document.createElement("br"),
            "Vârsta: " + elev.varsta,
            document.createElement("br"),
            "Nota: " + elev.nota
        );
        catalog.appendChild(div);
    });
}

function adaugaElev() {
    const nume = document.getElementById("numeInput").value.trim();
    const varsta = Number(document.getElementById("varstaInput").value);
    const nota = Number(document.getElementById("notaInput").value);

    if (nume === "" || !varsta || !nota) {
        alert("Completează corect toate câmpurile!");
        return;
    }

    let elevNou = {
        nume: nume,
        varsta: varsta,
        nota: nota
    };
    elevi.push(elevNou);

    document.getElementById("numeInput").value = "";
    document.getElementById("varstaInput").value = "";
    document.getElementById("notaInput").value = "";
    afiseazaElevi();
}

function stergeElev() {
    const nume = document.getElementById("stergeInput").value.trim().toLowerCase();
    const gasit = elevi.find(e => e.nume.toLowerCase() === nume);

    if (!gasit) {
        alert("Elevul nu a fost găsit!");
        return;
    }
    const index = elevi.indexOf(gasit);
    elevi.splice(index, 1);

    document.getElementById("stergeInput").value = "";
    afiseazaElevi();
}

function cautaElev() {
    const nume = document.getElementById("cautaInput").value.trim().toLowerCase();
    const rez = document.getElementById("rezultatCautare");
    const gasit = elevi.find(e => e.nume.toLowerCase() === nume);

    if (gasit) {
        rez.innerText = "Elev găsit!\nNume: " + gasit.nume +
            "\nVârsta: " + gasit.varsta +
            "\nNota: " + gasit.nota;
        rez.style.whiteSpace = "pre-line";
    } else {
        rez.textContent = "Elevul nu a fost găsit!";
    }
>>>>>>> df05d38b8bc303b752a73a0a2a6bfb15d7dc2073
}

afiseazaElevi();