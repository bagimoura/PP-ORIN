#include <stdio.h>

#define N 4096000

int main(void) {
    FILE *f = fopen("crescente.txt", "w");
    if (!f) {
        perror("Erro ao criar o arquivo");
        return 1;
    }

    for (int i = 1; i <= N; i++) {
        fprintf(f, "%d\n", i);
    }

    fclose(f);
    printf("crescente.txt gerado com %d numeros.\n", N);
    return 0;
}