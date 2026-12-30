@file:OptIn(ExperimentalJsExport::class)

/**
 * Keep just the best five finished rounds on a station, separately for solo and duo.
 * An uninterrupted station can finish fewer than 3,000 normal rounds per day.
 * Round zero always denotes an empty slot. Higher sync counts break equal scores.
 */
@JsExport
class Standings(previous: Int) {
    var rounds = if (previous in 0..9999) previous else 0
        private set
    val capacity = 5
    private val tickets = IntArray(capacity)
    private val scores = IntArray(capacity)
    private val syncs = IntArray(capacity)

    fun ticketAt(i: Int): Int = if (i in tickets.indices) tickets[i] else 0

    fun scoreAt(i: Int): Int = if (i in scores.indices) scores[i] else 0

    fun syncsAt(i: Int): Int = if (i in syncs.indices) syncs[i] else 0

    fun place(ticket: Int): Int {
        if (ticket <= 0) return 0
        for (i in tickets.indices) if (tickets[i] == ticket) return i + 1
        return 0
    }

    private fun leads(i: Int, ticket: Int, score: Int, count: Int): Boolean {
        if (score != scores[i]) return score > scores[i]
        if (count != syncs[i]) return count > syncs[i]
        return ticket < tickets[i]
    }

    /** Also used when reading a local record. No names, arbitrary strings or HTML. */
    fun restore(ticket: Int, score: Int, count: Int): Int {
        if (ticket !in 1..rounds || score !in 10..5000 || count !in 0..5) return 0
        if (place(ticket) != 0 || score % 10 != 0 || score < count * 220 || score > 4500 + count * 100) return 0
        for (i in tickets.indices) {
            if (!leads(i, ticket, score, count)) continue
            for (j in capacity - 1 downTo i + 1) {
                tickets[j] = tickets[j - 1]
                scores[j] = scores[j - 1]
                syncs[j] = syncs[j - 1]
            }
            tickets[i] = ticket
            scores[i] = score
            syncs[i] = count
            return i + 1
        }
        return 0
    }

    /** Advance the ticket even when a round scored zero. Zero scores stay off the list. */
    fun finish(score: Int, count: Int): Int {
        if (rounds >= 9999) return 0
        rounds++
        return restore(rounds, score, count)
    }
}

