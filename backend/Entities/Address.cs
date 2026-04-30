
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend.Entities;
public class Address
{
    [Key]
    public Guid Id { get; set; }

    [Required]
    public string Street { get; set; } = null!;

    [Required]
    public string City { get; set; } = null!;

    [ForeignKey("Client")]
    public Guid ClientId { get; set; }
}