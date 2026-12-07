#include <stdio.h>

#define N 4096000

int main(void) {
    FILE *f = fopen("decrescente.txt", "w");
    if (!f) {
        perror("Erro ao criar o arquivo");
        return 1;
    }

    for (int i = N; i >= 1; i--) {
        fprintf(f, "%d\n", i);
    }

    fclose(f);
    printf("decrescente.txt gerado com %d numeros.\n", N);
    return 0;
}