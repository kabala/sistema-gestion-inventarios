using AngularApp1.Server.Data;
using AngularApp1.Server.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AngularApp1.Server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrdenesCompraController : ControllerBase
{
    private readonly InventarioDbContext _context;

    public OrdenesCompraController(InventarioDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<OrdenCompra>>> Get()
    {
        return await _context.OrdenesCompra
            .AsNoTracking()
            .Include(o => o.Producto)
            .ThenInclude(p => p!.Proveedor)
            .OrderBy(o => o.OrdenCompraId)
            .ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<OrdenCompra>> Get(int id)
    {
        var orden = await _context.OrdenesCompra.FindAsync(id);
        if (orden is null)
            return NotFound();

        return orden;
    }

    [HttpPost]
    public async Task<ActionResult<OrdenCompra>> Post(OrdenCompra orden)
    {
        orden.Fecha = DateTime.Now;
        _context.OrdenesCompra.Add(orden);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = orden.OrdenCompraId }, orden);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var orden = await _context.OrdenesCompra.FindAsync(id);
        if (orden is null)
            return NotFound();

        _context.OrdenesCompra.Remove(orden);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
