# Redes Informáticas de Internet

Referencia consolidada de redes: topologías, **OSI vs TCP/IP**, encapsulación de PDUs, **TCP vs UDP**, **ARP / Ethernet**, cableado estructurado, **IPv4 / Subnetting** (con rangos RFC 1918 corregidos) y modos Cisco IOS.

*Referencias oficiales:* [RFC 1918 (Private IPv4)](https://datatracker.ietf.org/doc/html/rfc1918) · [MDN Web Networking & HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP)

---

## 1. Alcance, Acceso y Topologías

* **Por alcance geográfico:** **LAN** (local: hogar/oficina) → **MAN** (metropolitana) → **WAN** (extensa: países) → **Internet** (red de redes a través de ISPs).
* **Por acceso:** **Intranet** (solo organización) ⊂ **Extranet** (socios/proveedores autorizados) ⊂ **Internet** (pública).
* **Topologías:** Punto a punto, Bus, Anillo, **Estrella** (switch central, la más habitual en LAN), **Malla** (alta redundancia/tolerancia a fallos) y Árbol/Híbrida.
* **Tipos de entrega:** **Unicast** (1 a 1), **Anycast** (1 al nodo más cercano), **Multicast** (1 a un grupo), **Broadcast** (1 a todos en la subred).
* **Unidades:** en redes se usan prefijos decimales SI (`1 kbps = 1000 bps`, `1 Mbps = 1000 kbps`) y `1 Byte = 8 bits`; en almacenamiento binario se distinguen `KiB = 1024 B` y `MiB = 1024 KiB`.

---

## 2. Modelos OSI (7 Capas) vs TCP/IP (4 Capas) y PDUs

```mermaid
flowchart LR
  subgraph OSI["Modelo OSI (7 Capas)"]
    O7["7. Aplicación"]
    O6["6. Presentación"]
    O5["5. Sesión"]
    O4["4. Transporte"]
    O3["3. Red"]
    O2["2. Enlace de Datos"]
    O1["1. Física"]
  end
  subgraph TCPIP["Modelo TCP/IP (4 Capas)"]
    T4["Aplicación\nHTTP/HTTPS, DNS, SMTP, DHCP, SSH"]
    T3["Transporte\nTCP, UDP"]
    T2["Internet\nIPv4/IPv6, ICMP, NAT, OSPF/BGP"]
    T1["Acceso a la Red\nEthernet, Wi-Fi, ARP"]
  end
  subgraph PDU["Encapsulación (PDU)"]
    P4["Datos"] --> P3["Segmento / Datagrama"] --> P2["Paquete (IP)"] --> P1["Trama (MAC + FCS)"] --> P0["Bits (Señal)"]
  end
  O7 & O6 & O5 --- T4 --- P4
  O4 --- T3 --- P3
  O3 --- T2 --- P2
  O2 --- T1 --- P1
  O1 --- T1 --- P0
```

### Capa 4 — TCP vs UDP

| Atributo | TCP (*Transmission Control Protocol*) | UDP (*User Datagram Protocol*) |
|---|---|---|
| **Conexión** | Orientado a conexión (*3-way handshake*) | Sin conexión (*stateless*) |
| **Confiabilidad** | Garantiza entrega, orden y retransmisión (ACK) | *Best-effort* (sin confirmación ni reordenamiento) |
| **Velocidad / Overhead** | Mayor latencia y cabecera (20+ bytes) | Muy rápido y liviano (8 bytes) |
| **Modos de entrega** | Solo *Unicast* | *Unicast*, *Multicast* y *Broadcast* |
| **Casos típicos** | HTTP/HTTPS (1.1/2), SSH, SMTP, bases de datos | DNS, DHCP, VoIP, streaming, videojuegos, HTTP/3 (QUIC) |

### Capa 2 — Ethernet, MAC y ARP
* **Trama Ethernet Type II (64–1518 bytes):** `Dest MAC (6 B)` + `Src MAC (6 B)` + `EtherType (2 B)` + `Payload (46–1500 B)` + `FCS/CRC (4 B)`.
* **Dirección MAC:** identificador de 48 bits (12 dígitos hexadecimales) grabado en la NIC.
* **Protocolo ARP:** resuelve una IP conocida en su MAC dentro de la misma LAN.

```mermaid
sequenceDiagram
    participant A as Host A (192.168.1.10)
    participant LAN as Broadcast LAN (FF:FF:FF:FF:FF:FF)
    participant B as Host B (192.168.1.20)
    A->>LAN: ARP Request: ¿Quién tiene 192.168.1.20?
    LAN->>B: Entrega broadcast
    B->>A: ARP Reply (Unicast): Yo, mi MAC es AA:BB:CC:DD:EE:FF
```

---

## 3. Cableado de Par Trenzado (RJ-45)

| Categoría | Blindaje típico | Velocidad máx. (100 m) | Ancho de banda |
|---|---|---|---|
| **Cat 5e** | UTP (sin blindaje) | 1 Gbps | 100 MHz |
| **Cat 6** | UTP / STP | 1 Gbps *(10 Gbps ≤ 55 m)* | 250 MHz |
| **Cat 6a** | Blindado (FTP/STP) | 10 Gbps | 500 MHz |
| **Cat 7 / 8** | Blindado | 10 Gbps / 25–40 Gbps (≤ 30 m en Cat 8) | 600–2000 MHz |

* **Estándares RJ-45:**
  * **T568A:** 1 Verde-B, 2 Verde, 3 Naranja-B, 4 Azul, 5 Azul-B, 6 Naranja, 7 Café-B, 8 Café.
  * **T568B *(más extendido)*:** 1 Naranja-B, 2 Naranja, 3 Verde-B, 4 Azul, 5 Azul-B, 6 Verde, 7 Café-B, 8 Café.
* **Directo vs Cruzado:** tradicionalmente directo conectaba equipos distintos (PC–Switch) y cruzado equipos iguales (PC–PC); hoy casi todos los puertos Gigabit incorporan **Auto-MDI/MDI-X** y detectan el cable automáticamente.

---

## 4. Direccionamiento IPv4 y Subnetting

Una IPv4 tiene **32 bits** divididos en 4 octetos (`128, 64, 32, 16, 8, 4, 2, 1`). **IPv6** amplía a **128 bits**.

### Rangos especiales e IPv4 privadas (RFC 1918)

| Tipo / Uso | Rango CIDR | Hosts asignables ($2^n - 2$) |
|---|---|---|
| **Privada Clase A** | `10.0.0.0/8` (`255.0.0.0`) | $2^{24} - 2 = 16\,777\,214$ |
| **Privada Clase B** | `172.16.0.0/12` (`255.240.0.0`) | $2^{20} - 2 = 1\,048\,574$ |
| **Privada Clase C** | `192.168.0.0/16` (`255.255.0.0`) | $2^{16} - 2 = 65\,534$ *(en `/24` = 254)* |
| **Loopback (local)** | `127.0.0.0/8` | Localhost (`127.0.0.1`) |
| **Link-Local (APIPA)** | `169.254.0.0/16` | Autoconfiguración sin DHCP |
| **Documentación (TEST-NET-1)** | `192.0.2.0/24` | Solo ejemplos y pruebas |

### Ejemplo resuelto de subnetting (`/30`)
Dada la IP **`183.26.103.215/30`** (máscara `255.255.255.252`, quedan $32 - 30 = 2$ bits de host → $2^2 - 2 = 2$ hosts útiles, ideal para enlaces punto a punto):
1. **Dirección de red (`IP AND Máscara`):** `183.26.103.212`
2. **Rango de hosts asignables:** `183.26.103.213` – `183.26.103.214`
3. **Broadcast (bits de host en `1`):** `183.26.103.215`

---

## 5. Administración Remota y Modos Cisco IOS

> **Seguridad:** usar siempre **SSH (puerto 22)** y **TLS 1.3**; evitar protocolos obsoletos en texto plano como **Telnet (23)**, **FTP** o versiones legadas de SSL.

```mermaid
flowchart LR
    U["Modo Usuario\nRouter>"] -- "enable" --> P["Modo Privilegiado\nRouter#"]
    P -- "configure terminal" --> G["Configuración Global\nRouter(config)#"]
    G -- "interface g0/0" --> IF["Interfaz\nRouter(config-if)#"]
    G -- "line vty 0 4" --> LN["Línea\nRouter(config-line)#"]
    G -- "router ospf 1" --> RT["Enrutamiento\nRouter(config-router)#"]
    IF & LN & RT -. "exit / Ctrl+Z" .-> P
```
