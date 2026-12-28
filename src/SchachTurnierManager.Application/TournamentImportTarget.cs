using System.Security.Cryptography;
using System.Text.Json;
using SchachTurnierManager.Domain.Models;

namespace SchachTurnierManager.Application;

public sealed class ImportConflictException : InvalidOperationException
{
    public ImportConflictException() : base("Der überprüfte Turnierstand ist nicht mehr aktuell.") { }
}

public sealed record TournamentImportTarget(string Name, int RoundCount, string Revision)
{
    public static TournamentImportTarget? Read(TournamentState? state)
        => state is null ? null : new(state.Name, state.Rounds.Count, RevisionOf(state));

    public static void Verify(TournamentState? current, string expectedRevision)
    {
        if (current is null || !string.Equals(RevisionOf(current), expectedRevision, StringComparison.Ordinal))
            throw new ImportConflictException();
    }

    private static string RevisionOf(TournamentState state)
        => Convert.ToHexString(SHA256.HashData(JsonSerializer.SerializeToUtf8Bytes(state)));
}
