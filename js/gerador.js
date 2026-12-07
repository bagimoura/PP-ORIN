export function gerarVetor(n, tipo) {
    const arr = new Array(n);

    if (tipo === "crescente") {

        for (let i = 0; i < n; i++){
            arr[i] = i;
        } 

    } 
    else if (tipo === "decrescente") {

        for (let i = 0; i < n; i++){
            arr[i] = n - i;
        } 

    } 

    else if (tipo === "quaseOrdenado") {
        for (let i = 0; i < n; i++){
            arr[i] = i;
        } 

        // Desordena cerca de 5% das posições
        const qtdTrocas = Math.max(1, Math.floor(n * 0.05));
        for (let k = 0; k < qtdTrocas; k++) {
            const i = Math.floor(Math.random() * n);
            const j = Math.floor(Math.random() * n);
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    } 

    else {   // Aleatório
    
        for (let i = 0; i < n; i++) {
            arr[i] = Math.floor(Math.random() * n * 10);
        }
    }

    return arr;
}