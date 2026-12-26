/**
 * Proyecto Caja Registradora — Modelado de dominio con Java 25 LTS.
 * Documentación oficial: https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/math/BigDecimal.html
 */

package projects.caja;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public final class CajaRegistradoraApp {

    public sealed interface Producto permits Carne, Papa, Arroz {
        String sku();
        String nombre();
        BigDecimal precioUnitario();
    }

    public record Carne(String sku, String nombre, BigDecimal precioUnitario) implements Producto {
        public Carne {
            validarProducto(sku, nombre, precioUnitario);
            precioUnitario = precioUnitario.setScale(2, RoundingMode.HALF_UP);
        }
    }

    public record Papa(String sku, String nombre, BigDecimal precioUnitario) implements Producto {
        public Papa {
            validarProducto(sku, nombre, precioUnitario);
            precioUnitario = precioUnitario.setScale(2, RoundingMode.HALF_UP);
        }
    }

    public record Arroz(String sku, String nombre, BigDecimal precioUnitario) implements Producto {
        public Arroz {
            validarProducto(sku, nombre, precioUnitario);
            precioUnitario = precioUnitario.setScale(2, RoundingMode.HALF_UP);
        }
    }

    private static void validarProducto(String sku, String nombre, BigDecimal precio) {
        if (sku == null || sku.isBlank() || nombre == null || nombre.isBlank()) {
            throw new IllegalArgumentException("SKU y nombre son obligatorios.");
        }
        if (precio == null || precio.signum() <= 0) {
            throw new IllegalArgumentException("El precio unitario debe ser mayor que 0.");
        }
    }

    public record Movimiento(String tipo, String sku, int cantidad, BigDecimal total) {}

    public static final class CajaRegistradora {
        private final Map<String, Producto> catalogo = new LinkedHashMap<>();
        private final Map<String, Integer> stock = new LinkedHashMap<>();
        private final List<Movimiento> historial = new ArrayList<>();
        private BigDecimal saldoCaja = BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);

        public void registrarProducto(Producto producto, int stockInicial) {
            if (stockInicial < 0) throw new IllegalArgumentException("Stock inicial inválido.");
            catalogo.put(producto.sku(), producto);
            stock.put(producto.sku(), stockInicial);
        }

        public int consultarStock(String sku) {
            return stock.getOrDefault(sku, 0);
        }

        public BigDecimal consultarSaldoCaja() {
            return saldoCaja;
        }

        public List<Movimiento> historial() {
            return List.copyOf(historial);
        }

        public BigDecimal comprarStock(String sku, int cantidad) {
            Producto prod = obtenerProducto(sku);
            if (cantidad <= 0) throw new IllegalArgumentException("La cantidad debe ser positiva.");
            BigDecimal costo = prod.precioUnitario().multiply(BigDecimal.valueOf(cantidad))
                    .setScale(2, RoundingMode.HALF_UP);
            stock.merge(sku, cantidad, Integer::sum);
            saldoCaja = saldoCaja.subtract(costo);
            historial.add(new Movimiento("COMPRA", sku, cantidad, costo));
            return costo;
        }

        public BigDecimal vender(String sku, int cantidad) {
            Producto prod = obtenerProducto(sku);
            if (cantidad <= 0) throw new IllegalArgumentException("La cantidad debe ser positiva.");
            int disponible = consultarStock(sku);
            if (cantidad > disponible) {
                throw new IllegalStateException("Stock insuficiente para " + prod.nombre());
            }
            // Margen comercial del 25% sobre el costo base (fiel al proyecto original)
            BigDecimal precioVenta = prod.precioUnitario().multiply(new BigDecimal("1.25"));
            BigDecimal total = precioVenta.multiply(BigDecimal.valueOf(cantidad))
                    .setScale(2, RoundingMode.HALF_UP);
            stock.put(sku, disponible - cantidad);
            saldoCaja = saldoCaja.add(total);
            historial.add(new Movimiento("VENTA", sku, cantidad, total));
            return total;
        }

        private Producto obtenerProducto(String sku) {
            Producto prod = catalogo.get(sku);
            if (prod == null) throw new IllegalArgumentException("SKU no encontrado: " + sku);
            return prod;
        }
    }

    public static void main(String[] args) {
        var caja = new CajaRegistradora();
        caja.registrarProducto(new Carne("CARNE-01", "Lomo Premium", new BigDecimal("12.00")), 5);
        caja.registrarProducto(new Papa("PAPA-01", "Papa Negra", new BigDecimal("2.00")), 20);
        caja.registrarProducto(new Arroz("ARROZ-01", "Arroz Largo Fino", new BigDecimal("3.20")), 15);

        BigDecimal venta = caja.vender("CARNE-01", 2);
        System.out.println("Venta registrada: $" + venta);
        System.out.println("Stock restante CARNE-01: " + caja.consultarStock("CARNE-01"));
        System.out.println("Saldo en caja: $" + caja.consultarSaldoCaja());
    }
}
