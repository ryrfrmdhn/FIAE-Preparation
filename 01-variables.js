// ====================================
// 1. VAR (Veraltet - Function Scope)
// ====================================
var zielSprache = "Englisch";
if(true){
    var zielSprache = "Deutsch";
}

console.log("Var:", zielSprache);
// Notizen : Antwort ist Deutsch, denn if true das Antwort ist Deutsch.

// ============================================
// 2. LET (Modern -Block Scope & Veränderbar)
// ============================================

// Percobaan A: Block Scope (terkunci di dalam kurung kurawal)
let zielSpracheLet = "Englisch";
if(true){
    let zielSpracheLet ="Deutsch";
    console.log("Let di dalam if:", zielSpracheLet);
}
console.log("Let di luar if:", zielSpracheLet);

// Percobaan B: Mengubah Nilai (Reassigment)
let punkte = 0;
punkte = 10; 

console.log("Punkte Aktuell:", punkte)
//================================================
// 3. CONST (Modern - STandard & Unveräderlich)
//================================================

const zielBeruf = "Fachinformatiker für Anwendungsentwicklung";
const zielPunkte = 90;
//zielPunkte = 100
if (true){
    const zielPunkte = 100;
    console.log("Const di dalam if:", zielPunkte);
}
console.log("Beruf:", zielBeruf);
console.log("Const di luar if:", zielPunkte);