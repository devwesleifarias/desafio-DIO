let heroi = "Weslei"
let xp = 0
let rank = ""

if (xp <= 1000){rank = "ferro"}
else if (xp <= 2000){rank = "bronze"}
else if (xp <= 5000){rank = "prata"}
else if (xp <= 7000){rank = "ouro"}
else if (xp <= 8000){rank = "platina"}
else if (xp <= 9000){rank = "ascendente"}
else if (xp <= 10000){rank = "imortal"}
else {rank = "radiante"}

console.log("O Herói de nome " + heroi + " está no nível de " + rank)