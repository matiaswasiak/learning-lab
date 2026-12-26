/**
 * Lección 01 — Estructuras Lineales (ListaEnlazada, Pila LIFO, Cola FIFO) y BST genéricos.
 * Documentación oficial: https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/Deque.html
 */

package lessons;

import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;

public final class EstructurasDatos {

    public static final class Pila<T> {
        private static final class Nodo<T> {
            final T valor;
            final Nodo<T> siguiente;
            Nodo(T valor, Nodo<T> siguiente) {
                this.valor = valor;
                this.siguiente = siguiente;
            }
        }

        private Nodo<T> tope;
        private int tamano;

        public void push(T valor) {
            tope = new Nodo<>(valor, tope);
            tamano++;
        }

        public T pop() {
            if (tope == null) throw new NoSuchElementException("Pila vacía");
            T valor = tope.valor;
            tope = tope.siguiente;
            tamano--;
            return valor;
        }

        public int size() {
            return tamano;
        }
    }

    public static final class Cola<T> {
        private static final class Nodo<T> {
            final T valor;
            Nodo<T> siguiente;
            Nodo(T valor) {
                this.valor = valor;
            }
        }

        private Nodo<T> frente;
        private Nodo<T> fondo;
        private int tamano;

        public void enqueue(T valor) {
            Nodo<T> nuevo = new Nodo<>(valor);
            if (fondo == null) {
                frente = fondo = nuevo;
            } else {
                fondo.siguiente = nuevo;
                fondo = nuevo;
            }
            tamano++;
        }

        public T dequeue() {
            if (frente == null) throw new NoSuchElementException("Cola vacía");
            T valor = frente.valor;
            frente = frente.siguiente;
            if (frente == null) fondo = null;
            tamano--;
            return valor;
        }

        public int size() {
            return tamano;
        }
    }

    public static final class ArbolBinarioBusqueda<T extends Comparable<T>> {
        private static final class Nodo<T> {
            final T valor;
            Nodo<T> izquierdo;
            Nodo<T> derecho;
            Nodo(T valor) {
                this.valor = valor;
            }
        }

        private Nodo<T> raiz;

        public void insertar(T valor) {
            raiz = insertarRec(raiz, valor);
        }

        private Nodo<T> insertarRec(Nodo<T> actual, T valor) {
            if (actual == null) return new Nodo<>(valor);
            int cmp = valor.compareTo(actual.valor);
            if (cmp < 0) actual.izquierdo = insertarRec(actual.izquierdo, valor);
            else if (cmp > 0) actual.derecho = insertarRec(actual.derecho, valor);
            return actual;
        }

        public boolean contiene(T valor) {
            Nodo<T> actual = raiz;
            while (actual != null) {
                int cmp = valor.compareTo(actual.valor);
                if (cmp == 0) return true;
                actual = cmp < 0 ? actual.izquierdo : actual.derecho;
            }
            return false;
        }

        public List<T> inOrder() {
            List<T> salida = new ArrayList<>();
            inOrderRec(raiz, salida);
            return List.copyOf(salida);
        }

        private void inOrderRec(Nodo<T> nodo, List<T> salida) {
            if (nodo == null) return;
            inOrderRec(nodo.izquierdo, salida);
            salida.add(nodo.valor);
            inOrderRec(nodo.derecho, salida);
        }
    }
}
