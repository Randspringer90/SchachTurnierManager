using System.Text.Json;
using SchachTurnierManager.Domain.Models;
using SchachTurnierManager.WebApi;
using Xunit;

namespace SchachTurnierManager.Infrastructure.Tests;

public sealed class TournamentImportContractTests
{
    [Theory]
    [InlineData("{\"tournament\":{}}", false)]
    [InlineData("{\"tournament\":{},\"overwriteExisting\":false}", false)]
    [InlineData("{\"tournament\":{},\"overwriteExisting\":true}", true)]
    public void OverwriteRequiresExplicitOptIn(string json, bool expected)
    {
        Assert.False(new ImportTournamentRequest(new TournamentState()).OverwriteExisting);
        var request = JsonSerializer.Deserialize<ImportTournamentRequest>(json, JsonSerializerOptions.Web);
        Assert.NotNull(request);
        Assert.Equal(expected, request.OverwriteExisting);
    }
}
