using AngularApp1.Server.Models;
using Microsoft.EntityFrameworkCore;

namespace AngularApp1.Server.Data;

public class InventarioDbContext : DbContext
{
    public InventarioDbContext(DbContextOptions<InventarioDbContext> options)
        : base(options)
    {
    }

    public DbSet<Producto> Productos { get; set; }
    public DbSet<Proveedor> Proveedores { get; set; }
    public DbSet<OrdenCompra> OrdenesCompra { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Proveedor>().HasData(
            new Proveedor { ProveedorId = 1, Nombre = "Suministros del Norte", Direccion = "Av. Principal 123", Telefono = "555-0101", Email = "norte@example.com" },
            new Proveedor { ProveedorId = 2, Nombre = "Comercial del Sur", Direccion = "Calle Sur 456", Telefono = "555-0202", Email = "sur@example.com" }
        );

        modelBuilder.Entity<Producto>().HasData(
            new Producto { ProductoId = 1, Nombre = "Martillo", Descripcion = "Martillo de carpintero", Precio = 12.50m, Stock = 50, ProveedorId = 1 },
            new Producto { ProductoId = 2, Nombre = "Destornillador", Descripcion = "Destornillador plano", Precio = 5.75m, Stock = 120, ProveedorId = 1 },
            new Producto { ProductoId = 3, Nombre = "Taladro", Descripcion = "Taladro eléctrico 500W", Precio = 89.99m, Stock = 25, ProveedorId = 2 }
        );

        modelBuilder.Entity<OrdenCompra>().HasData(
            new OrdenCompra { OrdenCompraId = 1, Fecha = new DateTime(2026, 1, 10), ProductoId = 1, Cantidad = 10 },
            new OrdenCompra { OrdenCompraId = 2, Fecha = new DateTime(2026, 2, 15), ProductoId = 3, Cantidad = 5 }
        );
    }
}

