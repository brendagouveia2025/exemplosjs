//Função swap, trocar o valor de 2 posições tendo como parâmetro de entrada o vetor e as posições.
const swap = (vetor, pos1, pos2) => {
    [vetor[pos1], vetor[pos2]] = [vetor[pos2], vetor[pos1]];
};
//Função shuffle, embaralhar os elementos do vetor, tendo como parâmetro de entrada o vetor e a qtd de trocas
const shuffle = (vetor, trocas) => {
    for (let i = 0; i < trocas; i++) {
        let p1 = Math.floor(Math.random() * vetor.length);
        let p2 = Math.floor(Math.random() * vetor.length);
        swap(vetor, p1, p2);
    }
};

// Função bubble_sort, ordenar o vetor de inteiros
const bubble_sort = (vetor) => {
    let n = vetor.length;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (vetor[j] > vetor[j + 1]) swap(vetor, j, j + 1);
        }
    }
};

// Função selection_sort 
const selection_sort = (vetor) => {
    let n = vetor.length;
    for (let i = 0; i < n; i++) {
        let min = i;
        for (let j = i + 1; j < n; j++) {
            if (vetor[j] < vetor[min]) min = j;
        }
        swap(vetor, i, min);
    }
};

// Função quick_sort 
const quick_sort = (vetor, inicio, fim) => {
    if (inicio < fim) {
        let pivotIndex = particionamento(vetor, inicio, fim);
        quick_sort(vetor, inicio, pivotIndex - 1);
        quick_sort(vetor, pivotIndex + 1, fim);
    }
};

// Função particionamento 
const particionamento = (vetor, inicio, fim) => {
    let pivot = vetor[fim];
    let i = inicio - 1;
    for (let j = inicio; j < fim; j++) {
        if (vetor[j] < pivot) {
            i++;
            swap(vetor, i, j);
        }
    }
    swap(vetor, i + 1, fim);
    return i + 1;
};