namespace AngularApp1.Server.Models;

public class Producto
{
    public int ProductoId { get; set; }
    public string Nombre { get; set; } = string.Empty;
    public string Descripcion { get; set; } = string.Empty;
    public decimal Precio { get; set; }
    public int Stock { get; set; }

    public int ProveedorId { get; set; }
    public Proveedor? Proveedor { get; set; }
}
