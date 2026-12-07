#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <time.h>

#define N 4096000

/* xorshift64*: gerador proprio, porque o rand() do Windows so chega a 32767,
   o que deixaria o embaralhamento de 4 milhoes de numeros muito ruim. */
static uint64_t estado;

static uint64_t proximo(void) {
    estado ^= estado >> 12;
    estado ^= estado << 25;
    estado ^= estado >> 27;
    return estado * 2685821657736338717ULL;
}

int main(void) {
    estado = (uint64_t)time(NULL) * 6364136223846793005ULL + 1442695040888963407ULL;
    if (estado == 0) estado = 88172645463325252ULL;

    int *v = malloc(N * sizeof(int));
    if (!v) {
        fprintf(stderr, "Memoria insuficiente.\n");
        return 1;
    }

    for (int i = 0; i < N; i++) {
        v[i] = i + 1;
    }

    /* Fisher-Yates */
    for (int i = N - 1; i > 0; i--) {
        int j = (int)(proximo() % (uint64_t)(i + 1));
        int tmp = v[i];
        v[i] = v[j];
        v[j] = tmp;
    }

    FILE *f = fopen("aleatorio.txt", "w");
    if (!f) {
        perror("Erro ao criar o arquivo");
        free(v);
        return 1;
    }

    for (int i = 0; i < N; i++) {
        fprintf(f, "%d\n", v[i]);
    }

    fclose(f);
    free(v);
    printf("aleatorio.txt gerado com %d numeros.\n", N);
    return 0;
}