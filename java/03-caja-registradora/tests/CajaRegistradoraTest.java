package tests;

import java.math.BigDecimal;
import projects.caja.CajaRegistradoraApp;

public final class CajaRegistradoraTest {

    public static void main(String[] args) {
        var caja = new CajaRegistradoraApp.CajaRegistradora();
        caja.registrarProducto(
                new CajaRegistradoraApp.Carne("CARNE-01", "Asado", new BigDecimal("10.00")), 4);
        caja.registrarProducto(
                new CajaRegistradoraApp.Arroz("ARROZ-01", "Arroz", new BigDecimal("4.00")), 2);

        // Venta con margen del 25%: 2 * 10.00 * 1.25 = 25.00
        BigDecimal totalVenta = caja.vender("CARNE-01", 2);
        assert totalVenta.equals(new BigDecimal("25.00")) : "Esperado 25.00, obtenido " + totalVenta;
        assert caja.consultarStock("CARNE-01") == 2;

        // Compra de stock: 3 * 4.00 = 12.00 -> saldo = 25.00 - 12.00 = 13.00
        BigDecimal costoCompra = caja.comprarStock("ARROZ-01", 3);
        assert costoCompra.equals(new BigDecimal("12.00"));
        assert caja.consultarStock("ARROZ-01") == 5;
        assert caja.consultarSaldoCaja().equals(new BigDecimal("13.00"));
        assert caja.historial().size() == 2;

        // Venta con stock insuficiente lanza IllegalStateException
        boolean outOfStock = false;
        try {
            caja.vender("CARNE-01", 10);
        } catch (IllegalStateException ex) {
            outOfStock = true;
        }
        assert outOfStock;

        System.out.println("CajaRegistradoraTest: 3/3 pruebas OK");
    }
}
