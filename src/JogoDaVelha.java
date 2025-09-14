import java.util.Scanner;

public class JogoDaVelha {

    public static void mostrarTabuleiro(String[][] tab) {
        for (String[] linha : tab) {
            System.out.println(String.join(" | ", linha));
        }
        System.out.println();
    }

    public static boolean verificarVitoria(String[][] tab, String jogador) {
        // verificar linhas
        for (int i = 0; i < 3; i++) {
            if (tab[i][0].equals(jogador) && tab[i][1].equals(jogador) && tab[i][2].equals(jogador)) {
                return true;
            }
        }

        // verificar colunas
        for (int j = 0; j < 3; j++) {
            if (tab[0][j].equals(jogador) && tab[1][j].equals(jogador) && tab[2][j].equals(jogador)) {
                return true;
            }
        }

        // verificar diagonais
        if (tab[0][0].equals(jogador) && tab[1][1].equals(jogador) && tab[2][2].equals(jogador)) {
            return true;
        }
        if (tab[0][2].equals(jogador) && tab[1][1].equals(jogador) && tab[2][0].equals(jogador)) {
            return true;
        }

        return false;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        String[][] tabuleiro = {
                {"1", "2", "3"},
                {"4", "5", "6"},
                {"7", "8", "9"},
        };

        String jogador_atual = "X";
        for (int rodada = 0; rodada < 9; rodada++) {
            mostrarTabuleiro(tabuleiro);
            System.out.print("Jogador " + jogador_atual + ", escolha uma posição (1-9): ");
            int escolha = scanner.nextInt();

            int pos = escolha - 1;
            int linha = pos / 3;
            int coluna = pos % 3;

            if (tabuleiro[linha][coluna].equals("X") || tabuleiro[linha][coluna].equals("O")) {
                System.out.println("Posição já ocupada. Tente outra.");
            }
        }
    }
}
