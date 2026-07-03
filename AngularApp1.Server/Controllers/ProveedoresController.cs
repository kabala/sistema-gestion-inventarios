using AngularApp1.Server.Data;
using AngularApp1.Server.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AngularApp1.Server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProveedoresController : ControllerBase
{
    private readonly InventarioDbContext _context;

    public ProveedoresController(InventarioDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Proveedor>>> Get()
    {
        return await _context.Proveedores
            .AsNoTracking()
            .OrderBy(p => p.ProveedorId)
            .ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Proveedor>> Get(int id)
    {
        var proveedor = await _context.Proveedores.FindAsync(id);
        if (proveedor is null)
            return NotFound();

        return proveedor;
    }

    [HttpPost]
    public async Task<ActionResult<Proveedor>> Post(Proveedor proveedor)
    {
        _context.Proveedores.Add(proveedor);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = proveedor.ProveedorId }, proveedor);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Put(int id, Proveedor proveedor)
    {
        if (id != proveedor.ProveedorId)
            return BadRequest();

        _context.Entry(proveedor).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var proveedor = await _context.Proveedores.FindAsync(id);
        if (proveedor is null)
            return NotFound();

        _context.Proveedores.Remove(proveedor);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
