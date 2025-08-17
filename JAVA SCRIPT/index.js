function analyserPhrase(phrase) {
    let longueur = 0;
    let nbMots = 0;
    let nbVoyelles = 0;
    const voyelles = new Set(['a', 'e', 'i', 'o', 'u', 'y', 'A', 'E', 'I', 'O', 'U', 'Y']);
    
    if (phrase[phrase.length - 1] !== '.') {
        return "La phrase doit se terminer par un point";
    }
    
    let dansUnMot = false;
    
    for (const caractere of phrase) {
        if (caractere !== '.') {
            longueur++;
        }
        
        if (voyelles.has(caractere)) {
            nbVoyelles++;
        }
        
        if (caractere === ' ' || caractere === '.') {
            if (dansUnMot) {
                nbMots++;
                dansUnMot = false;
            }
        } else {
            dansUnMot = true;
        }
    }
    
    return {
        longueur,
        nbMots,
        nbVoyelles
    };
}

// Test
const phraseTest = "Ceci est une phrase exemple.";
const result = analyserPhrase(phraseTest);
console.log(result);