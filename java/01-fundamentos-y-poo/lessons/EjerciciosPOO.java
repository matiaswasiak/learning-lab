/**
 * Lección 02 — Ejercicios POO (Monedero y Nota académica) modernizados a Java 25.
 * Documentación oficial: https://docs.oracle.com/en/java/javase/25/language/records.html
 */

package lessons;

import java.math.BigDecimal;
import java.math.RoundingMode;

public final class EjerciciosPOO {

    public static final class Monedero {
        private BigDecimal saldo;

        public Monedero(BigDecimal saldoInicial) {
            if (saldoInicial == null || saldoInicial.signum() < 0) {
                throw new IllegalArgumentException("El saldo inicial debe ser >= 0.");
            }
            this.saldo = saldoInicial.setScale(2, RoundingMode.HALF_UP);
        }

        public BigDecimal consultarSaldo() {
            return saldo;
        }

        public void depositar(BigDecimal monto) {
            if (monto == null || monto.signum() <= 0) {
                throw new IllegalArgumentException("El depósito debe ser mayor que 0.");
            }
            this.saldo = this.saldo.add(monto).setScale(2, RoundingMode.HALF_UP);
        }

        public void extraer(BigDecimal monto) {
            if (monto == null || monto.signum() <= 0) {
                throw new IllegalArgumentException("La extracción debe ser mayor que 0.");
            }
            if (monto.compareTo(this.saldo) > 0) {
                throw new IllegalStateException("Fondos insuficientes.");
            }
            this.saldo = this.saldo.subtract(monto).setScale(2, RoundingMode.HALF_UP);
        }
    }

    public record Nota(int valor) {
        public Nota {
            if (valor < 0 || valor > 10) {
                throw new IllegalArgumentException("La nota debe estar entre 0 y 10.");
            }
        }

        public boolean aprobada() {
            return valor >= 4;
        }

        public boolean promocionada() {
            return valor >= 7;
        }

        public Nota recuperar(int nuevaNota) {
            Nota candidata = new Nota(nuevaNota);
            return candidata.valor > this.valor ? candidata : this;
        }
    }
}
