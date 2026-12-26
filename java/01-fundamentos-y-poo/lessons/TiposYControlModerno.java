/**
 * Lección 01 — Java 25 LTS: Records, Sealed Interfaces, Pattern Matching y BigDecimal.
 *
 * Documentación oficial:
 * - Records: https://docs.oracle.com/en/java/javase/25/language/records.html
 * - Sealed Classes: https://docs.oracle.com/en/java/javase/25/language/sealed-classes-and-interfaces.html
 * - Pattern Matching switch: https://docs.oracle.com/en/java/javase/25/language/pattern-matching-switch-expressions-and-statements.html
 */

package lessons;

import java.math.BigDecimal;
import java.math.RoundingMode;

public final class TiposYControlModerno {

    public sealed interface Figura permits Circulo, Rectangulo, CoronaCircular {
        double area();
    }

    public record Circulo(double radio) implements Figura {
        public Circulo {
            if (radio <= 0) {
                throw new IllegalArgumentException("El radio debe ser positivo.");
            }
        }

        @Override
        public double area() {
            return Math.PI * radio * radio;
        }
    }

    public record Rectangulo(double ancho, double alto) implements Figura {
        public Rectangulo {
            if (ancho <= 0 || alto <= 0) {
                throw new IllegalArgumentException("Ancho y alto deben ser positivos.");
            }
        }

        @Override
        public double area() {
            return ancho * alto;
        }
    }

    public record CoronaCircular(double radioInterior, double radioExterior) implements Figura {
        public CoronaCircular {
            if (radioInterior <= 0 || radioExterior <= radioInterior) {
                throw new IllegalArgumentException("Se requiere 0 < radioInterior < radioExterior.");
            }
        }

        @Override
        public double area() {
            return Math.PI * (radioExterior * radioExterior - radioInterior * radioInterior);
        }
    }

    // Pattern matching exhaustivo sobre `sealed interface`: no necesita rama `default`
    public static String describir(Figura figura) {
        return switch (figura) {
            case Circulo(double r) -> "Círculo de radio %.2f".formatted(r);
            case Rectangulo(double w, double h) -> "Rectángulo %.2f x %.2f".formatted(w, h);
            case CoronaCircular(double ri, double re) ->
                    "Corona circular (r=%.2f, R=%.2f)".formatted(ri, re);
        };
    }

    // Cálculo financiero exacto con BigDecimal (evita errores binarios de double)
    public static BigDecimal interesCompuesto(BigDecimal capitalInicial, BigDecimal tasaAnual, int periodos) {
        if (capitalInicial.signum() < 0 || tasaAnual.signum() < 0 || periodos < 0) {
            throw new IllegalArgumentException("Los parámetros financieros no pueden ser negativos.");
        }
        BigDecimal factor = BigDecimal.ONE.add(tasaAnual).pow(periodos);
        return capitalInicial.multiply(factor).setScale(2, RoundingMode.HALF_UP);
    }

    public static void main(String[] args) {
        Figura corona = new CoronaCircular(3.0, 5.0);
        System.out.println(describir(corona) + " -> área=" + "%.2f".formatted(corona.area()));
        BigDecimal monto = interesCompuesto(new BigDecimal("1000.00"), new BigDecimal("0.10"), 3);
        System.out.println("Interés compuesto (1000 al 10% x 3 años): " + monto);
    }
}
