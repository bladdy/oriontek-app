# 🚀 Backend - Gestión de Direcciones de Clientes

API REST desarrollada en .NET para la gestión de clientes y sus direcciones.

---

## 🛠️ Tecnologías

- .NET 8
- ASP.NET Core Web API
- Entity Framework Core
- SQLite

---

## 📦 Requisitos

Asegúrate de tener instalado:

- .NET SDK 8  
  https://dotnet.microsoft.com/download

- (Opcional) SQL Server  
  o usar SQLite (más simple)

---

## ⚙️ Instalación y Ejecución

### 1. Clonar repositorio

```bash
git clone https://github.com/tu-usuario/cliente-direcciones.git
cd backend
### 2. Restaurar dependencias
dotnet restore
### 3. Crear migraciones, aplicar las migracionesy crear base de datos

dotnet ef migrations add InitialCreate
dotnet ef database update
### 4. run the application
dotnet run
```
Esto iniciará el servidor en `http://localhost:5047` (o el puerto que se indique).