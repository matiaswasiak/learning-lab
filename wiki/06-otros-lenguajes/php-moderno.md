# PHP Moderno (PHP 8.3 / 8.4) — Fundamentos, POO y Arquitectura Web

Referencia consolidada de PHP actualizada desde PHP 7 hacia **PHP 8.3 / 8.4**, corrigiendo convenciones obsoletas y manteniendo los conceptos centrales de backend web, PSR y MVC.

*Documentación oficial:* [PHP Manual (`php.net`)](https://www.php.net/manual/es/) · [PHP-FIG PSR Standards](https://www.php-fig.org/psr/)

---

## 1. Tipos de datos y operadores clave

* **Escalares:** `bool`, `int`, `float`, `string` (comillas simples = literal; comillas dobles = interpolación `"{$var}"`).
* **Compuestos y especiales:** `array` (mapa ordenado clave-valor `[]`), `object`, `callable`, `iterable`, `null`, `mixed`, `never`.
* **Regla moderna:** habilitar `declare(strict_types=1);` al inicio de cada archivo y omitir la etiqueta de cierre `?>` en archivos que solo contienen PHP.

| Categoría | Operadores | Notas importantes |
|---|---|---|
| **Aritméticos** | `+`, `-`, `*`, `/`, `%`, `**` | `**` es potencia |
| **Comparación** | `==`, `===`, `!=`, `!==`, `<=>`, `??`, `?->` | Preferir siempre `===` / `!==`; `<=>` (*spaceship*) retorna `-1/0/1`; `??` (*null coalescing*); `?->` (*nullsafe*, PHP 8) |
| **Lógicos** | `&&`, `\|\|`, `!`, `and`, `or`, `xor` | `&&`/`\|\|` tienen mayor precedencia que `=` (preferirlos sobre `and`/`or`) |
| **Arrays** | `+` (unión por clave), `===` (mismo orden y tipos) | Concatenación de strings usa `.` |

---

## 2. POO Moderna en PHP 8.x

PHP 8 redujo drásticamente el boilerplate clásico con *Constructor Property Promotion*, `readonly`, `enum` nativos, `match` y atributos (`#[...]`):

```php
<?php
declare(strict_types=1);

namespace LearningLab\Catalog;

enum Currency: string {
    case USD = 'USD';
    case ARS = 'ARS';
}

readonly class Product {
    public function __construct(
        public string $sku,
        public string $title,
        public float $price,
        public Currency $currency = Currency::USD,
    ) {}

    public function marginRate(): float {
        return match ($this->currency) {
            Currency::USD => 0.20,
            Currency::ARS => 0.30,
        };
    }

    public function profit(): float {
        return $this->price * $this->marginRate();
    }
}
```

* **PHP 8.3 / 8.4:** constantes de clase tipadas (`public const string VERSION = '1.0';`), *property hooks* y visibilidad asimétrica (`public private(set) string $sku;`).
* **Estándares PHP-FIG clave:**
  * **PSR-4:** autoloading por namespaces mediante **Composer** (reemplaza `require_once` manuales).
  * **PSR-7 / PSR-15:** interfaces estándar de HTTP Request/Response (ej. `laminas/laminas-diactoros`) y middlewares.
  * **PSR-12 / PER Coding Style:** guía oficial de estilo.

---

## 3. Ciclo MVC, Bases de Datos y Seguridad Web

```mermaid
sequenceDiagram
    participant U as Usuario (Navegador)
    participant C as Controlador
    participant M as Modelo (PDO / Eloquent)
    participant DB as Base de Datos
    participant V as Vista (Twig 3 / HTML)

    U->>C: HTTP Request (GET / POST)
    C->>M: Solicita o muta datos
    M->>DB: Consulta parametrizada (SQL)
    DB-->>M: Registros
    M-->>C: Entidades / DTOs
    C->>V: Pasa datos saneados
    V-->>U: HTTP Response (HTML escapado o JSON)
```

### Checklist mínimo de seguridad en PHP
1. **SQL Injection:** usar siempre sentencias preparadas con **PDO** o un ORM (**Eloquent**), jamás concatenar variables en SQL.
2. **XSS:** escapar toda salida HTML (los motores modernos como **Twig 3** escapan automáticamente).
3. **Credenciales y transporte:** nunca enviar contraseñas por `GET` (quedan en logs/historial); usar `POST` sobre HTTPS y `password_hash()` / `password_verify()` (Argon2id/bcrypt).
4. **Redirecciones HTTP:** `301` es redirección permanente; `302` es temporal.
5. **Entorno local:** preferir Docker, `php -S` o herramientas dedicadas antes que exponer XAMPP en producción.
