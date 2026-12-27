# C (C17/C23) y C++ (C++20/23) — Fundamentos de Sistemas y Memoria

Referencia consolidada de **C** y **C++** orientada a entender qué ocurre debajo de lenguajes de alto nivel: compilación, memoria contigua, punteros, heap vs stack, IPC/sockets POSIX y POO sin Garbage Collector.

*Documentación oficial:* [cppreference — C](https://en.cppreference.com/w/c) · [cppreference — C++](https://en.cppreference.com/w/cpp)

---

## 1. Proceso de compilación y enlazado

```mermaid
flowchart LR
    S1["main.c"] --> PP1["Preprocesador\n(#include, #define)"] --> C1["Compilador\n(gcc / clang)"] --> O1["main.o"]
    S2["utils.c"] --> PP2["Preprocesador"] --> C2["Compilador"] --> O2["utils.o"]
    O1 --> L["Linker\n(Enlazador + librerías)"]
    O2 --> L
    L --> Bin["Ejecutable binario"]
```

```bash
# Compilación recomendada hoy (advertencias estrictas + sanitizers de memoria/UB)
gcc -std=c23 -Wall -Wextra -Wpedantic -fsanitize=address,undefined main.c -o app
g++ -std=c++23 -Wall -Wextra -Wpedantic -fsanitize=address,undefined main.cpp -o app
```

---

## 2. Tipos, memoria y punteros en C

* **Memoria en bytes:** cada variable referencia celdas contiguas de 1 byte (8 bits). Para portabilidad real preferir `<stdint.h>` (`int32_t`, `uint8_t`, `size_t`) en vez de asumir tamaños fijos de `int`/`long`.
* **Booleanos:** desde C99 existe `<stdbool.h>` (`_Bool`) y en **C23** `bool`, `true`, `false` y `nullptr` son palabras reservadas nativas.
* **Especificadores `printf` estándar:** `%d`/`%i` (`int`), `%ld` (`long`), `%u`/`%lu` (unsigned), `%zu` (`size_t`), `%f`/`%lf` (flotantes), `%c` (`char`), `%s` (string terminado en `'\0'`), `%x` (hex), `%p` (dirección de puntero).

### Punteros y pasaje por referencia
```c
#include <stdio.h>

void duplicar(int *valor) {
    if (valor != NULL) {
        *valor *= 2;
    }
}

int main(void) {
    int numero = 21;
    int *ptr = &numero;   // Siempre inicializar punteros antes de desreferenciar
    duplicar(ptr);
    printf("Valor: %d | Dirección: %p\n", numero, (void *)ptr);
    return 0;
}
```

### Arreglos vs Listas enlazadas y memoria dinámica (`heap`)
* **Arreglos (`int a[5]`):** elementos homogéneos en **memoria contigua**, índice base 0, acceso `O(1)` por desplazamiento desde la dirección base.
* **Listas enlazadas:** cada nodo (`struct Nodo { int dato; struct Nodo *sig; };`) se aloja dinámicamente con `malloc`/`calloc`, se redimensiona con `realloc` y **siempre debe liberarse con `free()`**.
* **Seguridad en strings:** nunca usar `gets()` (eliminada en C11 por *buffer overflow*). Usar `fgets(buf, sizeof buf, stdin)` y `snprintf`.
* **Detección de fugas:** combinar **AddressSanitizer (`-fsanitize=address`)** en desarrollo con **Valgrind (`valgrind --leak-check=full ./app`)**.

---

## 3. Archivos, Pipes y Sockets POSIX (Linux)

* **Archivos (`<stdio.h>`):** `fopen` (`r`, `w`, `a`, `rb`, `wb`), `fprintf`/`fgets`/`fread`/`fwrite`, y `fclose` obligatorio.
* **Pipes (`<unistd.h>`):** `pipe(fd)` crea un canal unidireccional entre procesos (`fd[1]` escritura → `fd[0]` lectura).
* **Sockets BSD (`<sys/socket.h>`, `<arpa/inet.h>`, `getaddrinfo`):**

```mermaid
flowchart LR
    subgraph Servidor
        S1["socket()"] --> S2["bind()"] --> S3["listen()"] --> S4["accept()"] --> S5["recv() / send()"] --> S6["close()"]
    end
    subgraph Cliente
        C1["socket()"] --> C2["connect()"] --> C3["send() / recv()"] --> C4["close()"]
    end
    C2 -. "TCP handshake" .-> S4
```

---

## 4. C++ Moderno (C++20 / C++23): POO y RAII

C++ extiende C con abstracciones de costo cero. Frente a apuntes antiguos de C++98, el código moderno se apoya en **RAII** (*Resource Acquisition Is Initialization*) para evitar `new`/`delete` manuales:

| Patrón legado (evitar) | Estándar C++20/23 recomendado |
|---|---|
| `char texto[50]` / arreglos C crudos | `std::string`, `std::string_view`, `std::array<T, N>`, `std::vector<T>` |
| `T* p = new T(); ... delete p;` | `std::unique_ptr<T>` / `std::shared_ptr<T>` (sin fugas de memoria) |
| `using namespace std;` en headers | Prefijo `std::` explícito |
| Sobreescribir métodos sin `virtual` | Marcar método base `virtual` y derivado `override` + destructor `virtual ~Base() = default;` |

### Polimorfismo correcto en C++ moderno
```cpp
#include <iostream>
#include <memory>
#include <vector>

class Forma {
public:
    virtual ~Forma() = default;
    virtual double area() const = 0;
};

class Rectangulo final : public Forma {
    double ancho_;
    double alto_;
public:
    Rectangulo(double ancho, double alto) : ancho_(ancho), alto_(alto) {}
    double area() const override { return ancho_ * alto_; }
};

int main() {
    std::vector<std::unique_ptr<Forma>> formas;
    formas.push_back(std::make_unique<Rectangulo>(4.0, 5.0));
    for (const auto& f : formas) {
        std::cout << "Área: " << f->area() << '\n';
    }
}
```

### Visibilidad en herencia (`class Hija : public Padre`)
* `public`: accesible desde el exterior y subclases.
* `protected`: accesible desde la propia clase y subclases, no desde el exterior.
* `private`: accesible únicamente dentro de la propia clase.
