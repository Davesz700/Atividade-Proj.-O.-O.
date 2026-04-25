# PDC and Observer Pattern

Este projeto implementa o padrão **Observer** para monitoramento de sensores em universidades.

## Arquitetura

| Classe | Padrão | Responsabilidade |
|--------|--------|------------------|
| **Model** | Subject | Ponte de comunicação - gerencia订阅 e notifica observers |
| **PCD** | Subject | Sensor que detecta mudanças e notifica o model |
| **University** | Observer | Recebe atualizações quando seu sensor muda |

## Fluxo

```
┌────────────┐     subscribe      ┌────────────┐
│ University │ ◄───────────────── │   Model    │
│ (Observer) │                    │  (Bridge)  │
└────────────┘                    └─────┬──────┘
       ▲                                  │
       │ update                            │ notify
       │                                   ▼
       │                            ┌────────────┐
       └─────────────────────────── │    PCD     │
              (value)              │  (Subject) │
                                   └────────────┘
```

## Classes

### Model
- **Função**: Bridge (ponte) entre PCD e University
- Implementa a interface `Subject`
- Gerencia o mapa de subscribers
- Faz a inversão de controle - o PCD não conhece as universidades, apenas o Model

### PCD (Sensor)
- **Função**: Subject concreto
- Representa um sensor (humidade, pH, temperatura)
- Quando seu valor muda, notifica o Model

### University
- **Função**: Observer concreto
- Assina um tipo de sensor específico
- Recebe atualizações via método `update()`

## Executando os testes

```bash
node --experimental-strip-types main.ts
# ou
npx tsx main.ts
```

## Exemplo de uso

```typescript
const model = new Model(["humidity", "ph", "temperature"]);

const humiditySensor = new PCD(model, "humidity");
const usp = new University("USP", humiditySensor);

model.subscribe("humidity", usp);
humiditySensor.setValue(45); // USP recebe notificação
```