package tests;

import java.math.BigDecimal;
import lessons.EjerciciosPOO;
import lessons.TiposYControlModerno;

/**
 * Ejecutar con: java -ea --class-path . 01-fundamentos-y-poo/tests/FundamentosTest.java
 * Nota: con JEP 458 (`java -ea`), mantenemos las pruebas autocontenidas verificando los contratos.
 */
public final class FundamentosTest {

    public static void main(String[] args) {
        // Test 1: Corona circular y Pattern Matching
        var corona = new TiposYControlModerno.CoronaCircular(3.0, 5.0);
        double expectedArea = Math.PI * (25.0 - 9.0);
        assert Math.abs(corona.area() - expectedArea) < 1e-9 : "Área de corona circular incorrecta";
        assert TiposYControlModerno.describir(corona).contains("Corona circular");

        // Test 2: Interés compuesto con BigDecimal exacto
        BigDecimal total = TiposYControlModerno.interesCompuesto(
                new BigDecimal("1000.00"), new BigDecimal("0.10"), 3);
        assert total.equals(new BigDecimal("1331.00")) : "Esperado 1331.00, obtenido " + total;

        // Test 3: Monedero (depósito, extracción y fondos insuficientes)
        var monedero = new EjerciciosPOO.Monedero(new BigDecimal("500.00"));
        monedero.depositar(new BigDecimal("250.50"));
        monedero.extraer(new BigDecimal("100.25"));
        assert monedero.consultarSaldo().equals(new BigDecimal("650.25"));

        boolean rejectedOverdraft = false;
        try {
            monedero.extraer(new BigDecimal("9999.00"));
        } catch (IllegalStateException ex) {
            rejectedOverdraft = true;
        }
        assert rejectedOverdraft : "Debió rechazar extracción superior al saldo";

        // Test 4: Nota inmutable y recuperación
        var nota = new EjerciciosPOO.Nota(3);
        assert !nota.aprobada();
        var recuperada = nota.recuperar(8);
        assert recuperada.aprobada() && recuperada.promocionada();
        assert recuperada.recuperar(5).valor() == 8 : "No debe bajar una nota al recuperar";

        System.out.println("FundamentosTest: 4/4 pruebas OK");
    }
}
