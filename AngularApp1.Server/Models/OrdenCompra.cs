namespace AngularApp1.Server.Models;

public class OrdenCompra
{
    public int OrdenCompraId { get; set; }
    public DateTime Fecha { get; set; }
    public int ProductoId { get; set; }
    public Producto? Producto { get; set; }
    public int Cantidad { get; set; }
}
