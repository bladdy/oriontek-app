using backend.Data;
using backend.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/[controller]")]
public class ClientsController : ControllerBase
{
    private readonly AppDbContext _context;

    public ClientsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var clients = await _context.Clients
            .Include(c => c.Addresses)
            .ToListAsync();

        return Ok(clients);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> Get(Guid id)
    {
        var client = await _context.Clients
            .Include(c => c.Addresses)
            .FirstOrDefaultAsync(c => c.Id == id);

        if (client == null)
            return NotFound("Cliente no encontrado");

        return Ok(client);
    }

    [HttpPost]
    public async Task<IActionResult> Post([FromBody] Client client)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        client.Id = Guid.NewGuid();

        foreach (var addr in client.Addresses)
        {
            addr.Id = Guid.NewGuid();
            addr.ClientId = client.Id;
        }

        _context.Clients.Add(client);
        await _context.SaveChangesAsync();

        return Ok(client);
    }


    [HttpPut("{id}")]
    public async Task<IActionResult> Put(Guid id, [FromBody] Client updated)
    {
        var client = await _context.Clients
            .Include(c => c.Addresses)
            .FirstOrDefaultAsync(c => c.Id == id);

        if (client == null)
            return NotFound("Cliente no encontrado");


        client.Name = updated.Name;
        client.Email = updated.Email;
        _context.Addresses.RemoveRange(client.Addresses);
        await _context.SaveChangesAsync();
        var newAddresses = updated.Addresses.Select(a => new Address
        {
            Id = Guid.NewGuid(),
            Street = a.Street,
            City = a.City,
            ClientId = client.Id
        }).ToList();

        await _context.Addresses.AddRangeAsync(newAddresses);

        await _context.SaveChangesAsync();

        return Ok(client);
    }
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var client = await _context.Clients.FindAsync(id);

        if (client == null)
            return NotFound(new { message = "Cliente no encontrado" });

        _context.Clients.Remove(client);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Cliente eliminado" });
    }
}