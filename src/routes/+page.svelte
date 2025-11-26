<script>
    let days = Array.from({ length: 12 }, (_, i) => i + 1);
</script>

<main>
    <h1>Advent of Code 2025</h1>

    <p>My solutions to the 2025 Advent of Code challenges.</p>

    <div class="calendar">
        {#each days as day}
            <a class="day" href="/days/{day < 10 ? `0${day}` : day}">
                {day < 10 ? `0${day}` : day}
            </a>
        {/each}
    </div>

    <a href="https://github.com/CsakiTheOne" target="_blank">GitHub</a>
</main>

<style>
    .calendar {
        display: flex;
        flex-wrap: wrap;
        gap: var(--spacing);
    }

    .day {
        padding: var(--spacing);
        box-shadow: inset 0 0 8px 0 black;
        text-decoration: none;
    }
</style>
