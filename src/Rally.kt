@file:OptIn(ExperimentalJsExport::class)

import kotlin.math.abs
import kotlin.math.max
import kotlin.math.min

/** All timing is in integer milliseconds of play. The presentation clock may pause. */
@JsExport
class Rally(val duo: Boolean) {
    val duration = 30_000
    val count = 25
    val window = 185
    val syncWindow = 80
    val sweet = 56
    val clean = 115
    private val times = IntArray(count)
    private val targets = IntArray(count)
    private val left = IntArray(count) { WAITING }
    private val right = IntArray(count) { WAITING }
    private val earned = IntArray(count)
    private val united = BooleanArray(count)

    var turn = 0
        private set
    var clock = 0
        private set
    var score = 0
        private set
    var chain = 0
        private set
    var longest = 0
        private set
    var saves = 0
        private set
    var perfects = 0
        private set
    var syncs = 0
        private set
    var pairs = 0
        private set

    init {
        val normal = intArrayOf(1370, 1250, 1120, 1010, 900)
        val bonus = intArrayOf(1430, 1420, 1400, 1380, 1350)
        for (i in 0 until count) {
            val section = i / 5
            val end = i % 5 == 4
            val interval = if (end) bonus[section] else normal[section]
            times[i] = due(i - 1) + interval
            targets[i] = if (end) 3 else if (i % 2 == 0) 1 else 2
        }
        check(times.last() + window < duration)
    }

    fun due(i: Int): Int = when {
        i < 0 -> 0
        i >= count -> duration
        else -> times[i]
    }

    // A bit for each wing: 1 = left, 2 = right, 3 = both.
    fun target(i: Int): Int = if (i in 0 until count) targets[i] else 0

    fun opens(i: Int): Int = due(i - 1) + 265

    fun delta(i: Int, wing: Int): Int {
        if (i !in 0 until count || (targets[i] and wing) == 0) return WAITING
        return if (wing == 1) left[i] else right[i]
    }

    fun grade(i: Int, wing: Int): Int {
        if (i !in 0 until count || (targets[i] and wing) == 0) return 0
        val offset = delta(i, wing)
        return when {
            offset == WAITING -> 0
            offset == MISSED -> -2
            offset < -window -> -1
            abs(offset) <= sweet -> 3
            abs(offset) <= clean -> 2
            else -> 1
        }
    }

    fun pointsAt(i: Int): Int = if (i in 0 until turn) earned[i] else 0

    fun syncedAt(i: Int): Boolean = i in 0 until turn && united[i]

    fun caughtAt(i: Int): Boolean = i in 0 until turn &&
            ((targets[i] and 1) == 0 || grade(i, 1) > 0) &&
            ((targets[i] and 2) == 0 || grade(i, 2) > 0)

    private fun settle(i: Int) {
        val target = targets[i]
        if ((target and 1) != 0 && left[i] == WAITING) left[i] = MISSED
        if ((target and 2) != 0 && right[i] == WAITING) right[i] = MISSED
        val a = grade(i, 1)
        val b = grade(i, 2)
        val both = target == 3
        val caught = if (both) a > 0 && b > 0 else max(a, b) > 0
        if (caught) {
            saves++
            chain++
            longest = max(longest, chain)
            if ((if (both) min(a, b) else max(a, b)) == 3) perfects++
            if (both) {
                pairs++
                // A solo player earns the extra hundred by landing in the central window.
                united[i] = if (duo) abs(left[i] - right[i]) <= syncWindow else a == 3
                if (united[i]) syncs++
            }
        } else {
            chain = 0
        }
        earned[i] = award(a) + award(b) + if (united[i]) 100 else 0
        score += earned[i]
    }

    private fun ready(i: Int): Boolean =
        ((targets[i] and 1) == 0 || left[i] != WAITING) &&
                ((targets[i] and 2) == 0 || right[i] != WAITING)

    fun advance(ms: Int) {
        clock = ms.coerceIn(clock, duration)
        while (turn < count) {
            val late = clock - times[turn]
            if (late < 0 || late <= window && !ready(turn)) return
            settle(turn)
            turn++
        }
    }

    /**
     * One committed swing per wing per flight. A wrong wing or held key cannot
     * spend the other player's swing. Returns a timing grade, or zero if ignored.
     */
    fun press(wing: Int, ms: Int): Int {
        if (ms < clock || ms < 0 || ms > duration) return 0
        advance(ms)
        val i = turn
        if (i >= count || ms < opens(i)) return 0
        val target = targets[i]
        if (duo && wing != 1 && wing != 2) return 0
        if (!duo && wing != 3) return 0
        val mask = target and wing
        val delta = ms - times[i]
        if (mask == 0) return 0
        if (((mask and 1) > 0 && left[i] != WAITING) ||
            ((mask and 2) > 0 && right[i] != WAITING)
        ) return 0
        if ((mask and 1) != 0) left[i] = delta
        if ((mask and 2) != 0) right[i] = delta
        val grade = grade(i, if ((mask and 1) != 0) 1 else 2)
        advance(ms)
        return grade
    }

    fun accuracy(wing: Int): Int {
        if (wing !in 1..2) return 0
        var total = 0
        var made = 0
        for (i in 0 until turn) {
            if ((targets[i] and wing) == 0) continue
            total++
            if (grade(i, wing) > 0) made++
        }
        return if (total == 0) 0 else (made * 100 + total / 2) / total
    }

    private companion object {
        const val WAITING = -10000
        const val MISSED = 10000
        fun award(grade: Int): Int = when (grade) {
            3 -> 150
            2 -> 100
            1 -> 60
            else -> 0
        }
    }
}

