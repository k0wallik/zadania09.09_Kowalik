function przeciwna(liczba) {
    return -liczba;
  }
  console.log(przeciwna(5)); 


const pelnoletni = (wiek) => wiek >= 18 ? "Pełnoletni" : "Niepełnoletni";
console.log(pelnoletni(20));


const obwodKola = (r) => 2 * Math.PI * r;
console.log(obwodKola(5));


function srednia(tablica) {
    let suma = 0;
    let min = tablica[0];
    let max = tablica[0];
  
    for (let i = 0; i < tablica.length; i++) {
      suma += tablica[i];
      if (tablica[i] < min) min = tablica[i];
      if (tablica[i] > max) max = tablica[i];
    }
  
    return {
      srednia: suma / tablica.length,
      min: min,
      max: max
    };
  }
  
  console.log(srednia([2, 5, 8, 1, 10]));
  