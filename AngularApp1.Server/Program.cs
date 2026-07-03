using AngularApp1.Server.Data;
using AngularApp1.Server.Models;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddOpenApi();

builder.Services.AddDbContext<InventarioDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("InventarioDatabase")));

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<InventarioDbContext>();
    db.Database.Migrate();
    SeedDatosIniciales(db);
}

app.UseDefaultFiles();
app.MapStaticAssets();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.MapFallbackToFile("/index.html");

app.Run();

static void SeedDatosIniciales(InventarioDbContext db)
{
    if (!db.Proveedores.Any())
    {
        db.Proveedores.AddRange(
            new Proveedor { ProveedorId = 1, Nombre = "Suministros del Norte", Direccion = "Av. Principal 123", Telefono = "555-0101", Email = "norte@example.com" },
            new Proveedor { ProveedorId = 2, Nombre = "Comercial del Sur", Direccion = "Calle Sur 456", Telefono = "555-0202", Email = "sur@example.com" }
        );

        db.SaveChanges();
    }

    if (!db.Productos.Any())
    {
        db.Productos.AddRange(
            new Producto { ProductoId = 1, Nombre = "Martillo", Descripcion = "Martillo de carpintero", Precio = 12.50m, Stock = 50, ProveedorId = 1 },
            new Producto { ProductoId = 2, Nombre = "Destornillador", Descripcion = "Destornillador plano", Precio = 5.75m, Stock = 120, ProveedorId = 1 },
            new Producto { ProductoId = 3, Nombre = "Taladro", Descripcion = "Taladro electrico 500W", Precio = 89.99m, Stock = 25, ProveedorId = 2 }
        );

        db.SaveChanges();
    }

    if (!db.OrdenesCompra.Any())
    {
        db.OrdenesCompra.AddRange(
            new OrdenCompra { OrdenCompraId = 1, Fecha = new DateTime(2026, 1, 10), ProductoId = 1, Cantidad = 10 },
            new OrdenCompra { OrdenCompraId = 2, Fecha = new DateTime(2026, 2, 15), ProductoId = 3, Cantidad = 5 }
        );

        db.SaveChanges();
    }
}
