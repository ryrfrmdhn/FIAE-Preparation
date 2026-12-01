// ==============================================
// 1. VAR (Veraltet - Function Scope)
// ==============================================
var zielSprache = "Englisch";
if(true){
    var zielSprache = "Deutsch";
}
console.log("Var:", zielSprache);

// Notizen (DE): Die Ausgabe ist "Deutsch", weil var den Block-Scope ignoriert und die äußere Variable überschreibt.
// Catatan (ID): Output-nya "Deutsch", karena var mengabaikan batas kurung kurawal (Block Scope) dan menimpa variabel di luar.

// ==============================================
// 2. LET (Modern -Block Scope & Veränderbar)
// ==============================================

// Ich habe Experiment A ausprobiert: Block-Gültigkeitsbereich (eingeschlossen in geschweifte Klammern)
// Percobaan A: Block Scope (terkunci di dalam kurung kurawal)

let zielSpracheLet = "Englisch";
if(true){
    let zielSpracheLet ="Deutsch";
    console.log("Let di dalam if:", zielSpracheLet);
}
console.log("Let di luar if:", zielSpracheLet);

// Ich habe Experiment B ausprobiert : Werte ändern (Neuzuweisung)
// Percobaan B: Mengubah Nilai (Reassignment)

let punkte = 0;
punkte = 10; 
console.log("Punkte Aktuell:", punkte);

// Notizen : let ist im Block-Scope isoliert und erlaubt eine Neuzuweisung des Wertes, aber keine erneute Deklaration.
// Catatan : let terisolasi di dalam Block Scope dan nilainya bisa diubah ulang, tetapi tidak boleh dideklarasikan ulang.

//================================================
// 3. CONST (Modern - Standard & Unveränderlich)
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

// Notizen : const ist der Standard für unveränderliche Werte (Neuzuweisung führt zu TypeError) und gilt nur im Block-Scope.
// Catatan : const adalah standar untuk nilai tetap (mengubah nilai memicu TypeError) dan hanya berlaku di dalam Block Scope.