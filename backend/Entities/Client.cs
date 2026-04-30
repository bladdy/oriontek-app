
using System.ComponentModel.DataAnnotations;

namespace backend.Entities;
public class Client
{
    [Key]
    public Guid Id { get; set; }

    [Required]
    public string Name { get; set; } = null!;

    [Required]
    [EmailAddress]
    public string Email { get; set; } = null!;

    public List<Address> Addresses { get; set; } = new();
}