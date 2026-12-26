package tests;

import java.util.List;
import java.util.NoSuchElementException;
import lessons.EstructurasDatos;

public final class EstructurasTest {

    public static void main(String[] args) {
        // Pila LIFO
        var pila = new EstructurasDatos.Pila<String>();
        pila.push("A");
        pila.push("B");
        pila.push("C");
        assert pila.pop().equals("C");
        assert pila.pop().equals("B");
        assert pila.size() == 1;

        // Cola FIFO
        var cola = new EstructurasDatos.Cola<Integer>();
        cola.enqueue(10);
        cola.enqueue(20);
        cola.enqueue(30);
        assert cola.dequeue() == 10;
        assert cola.dequeue() == 20;
        assert cola.size() == 1;

        // Cola vacía lanza NoSuchElementException
        cola.dequeue();
        boolean emptyCaught = false;
        try {
            cola.dequeue();
        } catch (NoSuchElementException ex) {
            emptyCaught = true;
        }
        assert emptyCaught;

        // Árbol Binario de Búsqueda (inOrder produce lista ordenada sin duplicados)
        var bst = new EstructurasDatos.ArbolBinarioBusqueda<Integer>();
        for (int n : List.of(50, 20, 70, 10, 30, 70)) {
            bst.insertar(n);
        }
        assert bst.contiene(30);
        assert !bst.contiene(99);
        assert bst.inOrder().equals(List.of(10, 20, 30, 50, 70));

        System.out.println("EstructurasTest: 4/4 pruebas OK");
    }
}
