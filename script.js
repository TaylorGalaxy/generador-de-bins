document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('generate-btn');
    const output = document.getElementById('output');
    const status = document.getElementById('status');

    btn.addEventListener('click', () => {
        const bin = document.getElementById('bin').value.trim();
        const inputMes = document.getElementById('mes').value.trim();
        const inputAnio = document.getElementById('anio').value.trim();
        const inputNip = document.getElementById('nip-input').value.trim();
        const cant = parseInt(document.getElementById('cant').value) || 1;

        if (bin.length < 6) {
            status.innerText = "BIN Inválido";
            return;
        }

        let lista = "";

        for (let i = 0; i < cant; i++) {
            let num = generarCC(bin);
            let mes = inputMes || Math.floor(Math.random() * 12 + 1).toString().padStart(2, '0');
            let anio = inputAnio || (2026 + Math.floor(Math.random() * 5)).toString();
            
            let cvvLen = (num.startsWith('34') || num.startsWith('37')) ? 4 : 3;
            let cvv = "";
            for(let j=0; j<cvvLen; j++) cvv += Math.floor(Math.random() * 10);

            let nip = inputNip || Math.floor(1000 + Math.random() * 9000).toString();
            
            // DETECTAR BANCO / RED
            let banco = detectarRed(num);

            lista += `${num} | ${mes}/${anio} | ${cvv} | ${nip} | ${banco}\n`;
        }

        output.value = lista;
        status.innerText = "Generado con Éxito";
    });
});

function detectarRed(n) {
    if (n.startsWith('4')) return "VISA";
    if (/^5[1-5]/.test(n)) return "MASTERCARD";
    if (n.startsWith('34') || n.startsWith('37')) return "AMEX";
    if (n.startsWith('6011') || n.startsWith('65')) return "DISCOVER";
    if (n.startsWith('35')) return "JCB";
    return "OTRO";
}

function generarCC(p) {
    let res = "";
    let l = p.length >= 16 ? 15 : p.length;
    for (let i = 0; i < l; i++) {
        let c = p[i].toLowerCase();
        res += (c === 'x') ? Math.floor(Math.random() * 10) : c;
    }
    let suma = 0;
    let d = res.split('').reverse();
    for (let i = 0; i < d.length; i++) {
        let n = parseInt(d[i]);
        if (i % 2 === 0) {
            n *= 2;
            if (n > 9) n -= 9;
        }
        suma += n;
    }
    let ctrl = (10 - (suma % 10)) % 10;
    return res + ctrl;
}