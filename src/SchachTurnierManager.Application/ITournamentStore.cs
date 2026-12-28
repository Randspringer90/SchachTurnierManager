using SchachTurnierManager.Domain.Models;

namespace SchachTurnierManager.Application;

public interface ITournamentStore
{
    IReadOnlyList<TournamentState> List();
    TournamentState? Get(Guid id);
    void Save(TournamentState tournament, bool overwriteExisting = true);
    // Never emulate compare-and-replace with a separate read followed by Save.
    void ReplaceReviewed(TournamentState tournament, string expectedRevision)
        => throw new NotSupportedException("Der Speicher unterstützt keine geprüfte Ersetzung.");
    TResult UpdateAtomically<TResult>(Guid id, Func<TournamentState, TResult> update);
    bool Delete(Guid id, Action<TournamentState>? beforeDelete = null);
}
