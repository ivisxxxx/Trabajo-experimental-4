class AnalizadorTexto {
    constructor() {
        this.texto = "";
    }

    obtenerTexto() {
        this.texto = document.getElementById('miTexto').value;
        return this.texto;
    }

    // 1. Contar palabras 
    contarPalabras() {
        let contador = 0;
        let enPalabra = false;
        let i = 0;
        
        for (i = 0; i < this.texto.length; i++) {
            let letra = this.texto[i];
            
            if (letra === ' ' || letra === '\n') {
                if (enPalabra) {
                    contador++;
                    enPalabra = false;
                }
            } else {
                enPalabra = true;
            }
        }
        
        if (enPalabra) {
            contador++;
        }
        
        return contador;
    }
    
    // 2. Contar signos de puntuación
    contarSignos() {
        let signos = [',', '.', ':', ';', '!', '?', '¿', '¡'];
        let contador = 0;
        let i = 0;
        let j = 0;
        
        for (i = 0; i < this.texto.length; i++) {
            for (j = 0; j < signos.length; j++) {
                if (this.texto[i] === signos[j]) {
                    contador++;
                    break;
                }
            }
        }
        
        return contador;
    }
    
    // 3. Contar vocales
    contarVocales() {
        let vocales = 'aeiouAEIOU';
        let contador = 0;
        let i = 0;
        let j = 0;
        
        for (i = 0; i < this.texto.length; i++) {
            for (j = 0; j < vocales.length; j++) {
                if (this.texto[i] === vocales[j]) {
                    contador++;
                    break;
                }
            }
        }
        
        return contador;
    }
    
    // 4. Contar consonantes 
    contarConsonantes() {
        let vocales = 'aeiouAEIOU';
        let contador = 0;
        let i = 0;
        let j = 0;
        
        for (i = 0; i < this.texto.length; i++) {
            let letra = this.texto[i];
            let esLetra = false;
            
            if ((letra >= 'a' && letra <= 'z') || (letra >= 'A' && letra <= 'Z')) {
                esLetra = true;
            }
            
            let esVocal = false;
            for (j = 0; j < vocales.length; j++) {
                if (letra === vocales[j]) {
                    esVocal = true;
                    break;
                }
            }
            
            if (esLetra && !esVocal) {
                contador++;
            }
        }
        
        return contador;
    }
    
    // 5. Contar dígitos 
    contarDigitos() {
        let contador = 0;
        let i = 0;
        
        for (i = 0; i < this.texto.length; i++) {
            if (this.texto[i] >= '0' && this.texto[i] <= '9') {
                contador++;
            }
        }
        
        return contador;
    }
    
    // 6. Contar palabras con mayúscula
    contarMayusculas() {
        let contador = 0;
        let nuevaPalabra = true;
        let i = 0;
        
        for (i = 0; i < this.texto.length; i++) {
            let letra = this.texto[i];
            
            if (letra === ' ' || letra === '\n') {
                nuevaPalabra = true;
            } else {
                if (nuevaPalabra) {
                    if (letra >= 'A' && letra <= 'Z') {
                        contador++;
                    }
                    nuevaPalabra = false;
                }
            }
        }
        
        return contador;
    }
    
    // 7. Contar palabras con minúscula
    contarMinusculas() {
        let contador = 0;
        let nuevaPalabra = true;
        let i = 0;
        
        for (i = 0; i < this.texto.length; i++) {
            let letra = this.texto[i];
            
            if (letra === ' ' || letra === '\n') {
                nuevaPalabra = true;
            } else {
                if (nuevaPalabra) {
                    if (letra >= 'a' && letra <= 'z') {
                        contador++;
                    }
                    nuevaPalabra = false;
                }
            }
        }
        
        return contador;
    }
    
    // 8. Contar párrafos
    contarParrafos() {
        if (this.texto.trim().length === 0) return 0;
        
        let contador = 1;
        let i = 0;
        
        for (i = 0; i < this.texto.length; i++) {
            if (this.texto[i] === '\n') {
                contador++;
            }
        }
        
        return contador;
    }
    
    // 9. Invertir texto
    invertirTexto() {
        let resultado = '';
        let i = 0;
        
        for (i = this.texto.length - 1; i >= 0; i--) {
            resultado = resultado + this.texto[i];
        }
        
        return resultado;
    }
    
    // 10. Contar todos caracteres
    contarTodosCaracteres() {
        return this.texto.length;
    }
    
    // 11. Buscar palabra
    buscarPalabraEnTexto(palabra) {
        let i = 0;
        let j = 0;
        
        for (i = 0; i <= this.texto.length - palabra.length; i++) {
            let coincide = true;
            
            for (j = 0; j < palabra.length; j++) {
                if (this.texto[i + j] !== palabra[j]) {
                    coincide = false;
                    break;
                }
            }
            
            if (coincide) {
                let antes = i === 0 || this.texto[i - 1] === ' ' || this.texto[i - 1] === '\n';
                let despues = i + palabra.length === this.texto.length || 
                              this.texto[i + palabra.length] === ' ' || 
                              this.texto[i + palabra.length] === '\n';
                
                if (antes && despues) {
                    return true;
                }
            }
        }
        
        return false;
    }
    
    // 12. Contar un carácter específico
    contarCaracterEspecifico(caracter) {
        let contador = 0;
        let i = 0;
        
        for (i = 0; i < this.texto.length; i++) {
            if (this.texto[i] === caracter) {
                contador++;
            }
        }
        
        return contador; 
    }
    
    // 13. Caracteres en posiciones pares
    contarCaracteresPosicionesPares() {
        let contador = 0;
        let i = 0;
        
        for (i = 0; i < this.texto.length; i = i + 2) {
            contador++;
        }
        
        return contador;
    }
    
    // 14. Caracteres en posiciones impares
    contarCaracteresPosicionesImpares() {
        let contador = 0;
        let i = 1;
        
        for (i = 1; i < this.texto.length; i = i + 2) {
            contador++;
        }
        
        return contador;
    }
    
    // 15. Agregar texto
    agregarTextoAlInicioYFinal(fragmento) {
        return {
            alInicio: fragmento + ' ' + this.texto,
            alFinal: this.texto + ' ' + fragmento
        };
    }

    analizarTodo() {
        this.obtenerTexto();
        
        let resultados = {
            palabras: this.contarPalabras(),
            signos: this.contarSignos(),
            vocales: this.contarVocales(),
            consonantes: this.contarConsonantes(),
            digitos: this.contarDigitos(),
            mayusculas: this.contarMayusculas(),
            minusculas: this.contarMinusculas(),
            parrafos: this.contarParrafos(),
            caracteres: this.contarTodosCaracteres(),
            posPares: this.contarCaracteresPosicionesPares(),
            posImpares: this.contarCaracteresPosicionesImpares(),
            invertido: this.invertirTexto()
        };
        
        this.mostrarResultados(resultados);
    }

    mostrarResultados(resultados) {
        let divResultados = document.getElementById('resultados');
        divResultados.innerHTML = `
            <div class="result-item">1. Palabras: ${resultados.palabras}</div>
            <div class="result-item">2. Signos de puntuación: ${resultados.signos}</div>
            <div class="result-item">3. Vocales: ${resultados.vocales}</div>
            <div class="result-item">4. Consonantes: ${resultados.consonantes}</div>
            <div class="result-item">5. Dígitos: ${resultados.digitos}</div>
            <div class="result-item">6. Palabras con mayúscula: ${resultados.mayusculas}</div>
            <div class="result-item">7. Palabras con minúscula: ${resultados.minusculas}</div>
            <div class="result-item">8. Párrafos: ${resultados.parrafos}</div>
            <div class="result-item">9. Texto invertido: "${resultados.invertido}"</div>
            <div class="result-item">10. Total caracteres: ${resultados.caracteres}</div>
            <div class="result-item">13. Posiciones pares: ${resultados.posPares}</div>
            <div class="result-item">14. Posiciones impares: ${resultados.posImpares}</div>
        `;
    }

    buscarPalabra() {
        this.obtenerTexto();
        let palabra = prompt('Ingresa la palabra a buscar:');
        
        if (palabra) {
            let encontrada = this.buscarPalabraEnTexto(palabra);
            alert(encontrada 
                ? `La palabra "${palabra}" SÍ está en el texto.` 
                : `La palabra "${palabra}" NO está en el texto.`);
        }
    }

    contarCaracter() {
        this.obtenerTexto();
        let caracter = prompt('Ingresa el carácter a contar:');
        
        if (caracter && caracter.length === 1) {
            let cantidad = this.contarCaracterEspecifico(caracter);
            alert(`El carácter '${caracter}' aparece ${cantidad} veces.`);
        } else {
            alert('Ingresa solo un carácter.');
        }
    }

    agregarTexto() {
        this.obtenerTexto();
        let fragmento = prompt('Ingresa el texto a agregar:');
        
        if (fragmento) {
            let resultado = this.agregarTextoAlInicioYFinal(fragmento);
            alert(`Inicio:\n"${resultado.alInicio}"\n\nFinal:\n"${resultado.alFinal}"`);
        }
    }

    limpiarTexto() {
        document.getElementById('miTexto').value = '';
        this.texto = '';
        document.getElementById('resultados').innerHTML = '';
    }
}


function negrita() {
    let caja = document.getElementById('miTexto');
    caja.style.fontWeight = caja.style.fontWeight === 'bold' ? 'normal' : 'bold';
}

function cursiva() {
    let caja = document.getElementById('miTexto');
    caja.style.fontStyle = caja.style.fontStyle === 'italic' ? 'normal' : 'italic';
}

function subrayado() {
    let caja = document.getElementById('miTexto');
    caja.style.textDecoration = caja.style.textDecoration === 'underline' ? 'none' : 'underline';
}

function aumentar() {
    let caja = document.getElementById('miTexto');
    let tamaño = parseInt(window.getComputedStyle(caja).fontSize);
    caja.style.fontSize = (tamaño + 2) + 'px';
}

function reducir() {
    let caja = document.getElementById('miTexto');
    let tamaño = parseInt(window.getComputedStyle(caja).fontSize);
    if (tamaño > 10) {
        caja.style.fontSize = (tamaño - 2) + 'px';
    }
}

function cortar() {
    let caja = document.getElementById('miTexto');
    caja.select();
    document.execCommand('cut');
}

function copiar() {
    let caja = document.getElementById('miTexto');
    caja.select();
    document.execCommand('copy');
    alert('Texto copiado al portapapeles');
}

function pegar() {
    let caja = document.getElementById('miTexto');
    caja.focus();
    document.execCommand('paste');
}

let analizador = new AnalizadorTexto();

window.onload = function() {
    analizador.analizarTodo();
}; 