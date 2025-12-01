# API Documentation

## Endpoint Overview

The GraphQL API is available at `http://localhost:3000/graphql` when the server is running.

## GraphQL Schema

### Types

#### `FacturaModel`

Represents an invoice.

```graphql
type FacturaModel {
  id: Int!
  numero: String!
  fecha: DateTime!
  total: Float!
  detalles: [DetalleFacturaModel!]
}
```

#### `DetalleFacturaModel`

Represents an invoice detail/line item.

```graphql
type DetalleFacturaModel {
  id: Int!
  descripcion: String!
  cantidad: Int!
  precio: Float!
}
```

### Input Types

#### `CreateFacturaInput`

Input for creating a new invoice.

```graphql
input CreateFacturaInput {
  numero: String!
  fecha: DateTime!
  total: Float!
  detalles: [CreateDetalleInput!]
}
```

#### `CreateDetalleInput`

Input for creating invoice details.

```graphql
input CreateDetalleInput {
  descripcion: String!
  cantidad: Int!
  precio: Float!
}
```

---

## Queries

### `facturas`

Retrieve all invoices.

**Query**:
```graphql
query {
  facturas {
    id
    numero
    fecha
    total
    detalles {
      id
      descripcion
      cantidad
      precio
    }
  }
}
```

**Response**:
```json
{
  "data": {
    "facturas": [
      {
        "id": 1,
        "numero": "FAC-2025-001",
        "fecha": "2025-12-01T10:00:00Z",
        "total": 1500.0,
        "detalles": [
          {
            "id": 1,
            "descripcion": "Producto A",
            "cantidad": 2,
            "precio": 500.0
          }
        ]
      }
    ]
  }
}
```

---

### `factura(id: Int!)`

Retrieve a single invoice by ID.

**Query**:
```graphql
query {
  factura(id: 1) {
    id
    numero
    fecha
    total
    detalles {
      id
      descripcion
      cantidad
      precio
    }
  }
}
```

**Response**:
```json
{
  "data": {
    "factura": {
      "id": 1,
      "numero": "FAC-2025-001",
      "fecha": "2025-12-01T10:00:00Z",
      "total": 1500.0,
      "detalles": [
        {
          "id": 1,
          "descripcion": "Producto A",
          "cantidad": 2,
          "precio": 500.0
        }
      ]
    }
  }
}
```

---

## Mutations

### `createFactura(input: CreateFacturaInput!)`

Create a new invoice with details.

**Mutation**:
```graphql
mutation {
  createFactura(
    input: {
      numero: "FAC-2025-002"
      fecha: "2025-12-02T14:30:00Z"
      total: 2500.0
      detalles: [
        {
          descripcion: "Servicio de Desarrollo"
          cantidad: 10
          precio: 200.0
        }
        {
          descripcion: "Hosting Mensual"
          cantidad: 1
          precio: 500.0
        }
      ]
    }
  ) {
    id
    numero
    fecha
    total
    detalles {
      id
      descripcion
      cantidad
      precio
    }
  }
}
```

**Response**:
```json
{
  "data": {
    "createFactura": {
      "id": 2,
      "numero": "FAC-2025-002",
      "fecha": "2025-12-02T14:30:00Z",
      "total": 2500.0,
      "detalles": [
        {
          "id": 2,
          "descripcion": "Servicio de Desarrollo",
          "cantidad": 10,
          "precio": 200.0
        },
        {
          "id": 3,
          "descripcion": "Hosting Mensual",
          "cantidad": 1,
          "precio": 500.0
        }
      ]
    }
  }
}
```

---

## Error Handling

If a query or mutation fails, the response includes an `errors` field:

```json
{
  "errors": [
    {
      "message": "Invalid input",
      "extensions": {
        "code": "GRAPHQL_VALIDATION_FAILED"
      }
    }
  ]
}
```

---

## Testing with GraphQL Playground

1. Start the server: `npm run start:dev`
2. Open `http://localhost:3000/graphql` in your browser
3. Paste queries/mutations into the left panel
4. Click the play button or press `Ctrl+Enter` to execute
5. View results in the right panel

---

## Field Types

- `Int!`: Required integer
- `String!`: Required string
- `Float!`: Required decimal number
- `DateTime!`: Required ISO 8601 timestamp
- `[Type!]`: Non-null list of non-null items
- `Type!`: Required (non-nullable)
- `Type`: Optional (nullable)

---

## Tips

- Use **fragments** for reusable field selections:
  ```graphql
  fragment FacturaDetails on FacturaModel {
    id
    numero
    total
    detalles { id descripcion cantidad precio }
  }

  query {
    facturas {
      ...FacturaDetails
    }
  }
  ```

- **Alias** fields to avoid conflicts:
  ```graphql
  query {
    firstInvoice: factura(id: 1) { numero total }
    secondInvoice: factura(id: 2) { numero total }
  }
  ```

- Use **variables** for cleaner mutations:
  ```graphql
  mutation CreateNewFactura($input: CreateFacturaInput!) {
    createFactura(input: $input) {
      id
      numero
      total
    }
  }
  ```

  Variables (JSON):
  ```json
  {
    "input": {
      "numero": "FAC-2025-003",
      "fecha": "2025-12-03T10:00:00Z",
      "total": 3000.0,
      "detalles": [{ "descripcion": "Item", "cantidad": 1, "precio": 3000.0 }]
    }
  }
  ```
