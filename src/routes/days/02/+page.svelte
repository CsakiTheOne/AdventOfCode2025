<script lang="ts">
    let input = $state("");
    let rangeCount = $state(0);
    let answer = $state(0);

    $effect(() => {
        const ranges = input.replace("\n", "").split(",");
        rangeCount = ranges.length;
        let invalidIdsSum = 0;

        ranges.forEach((range) => {
            const [start, end] = range
                .split("-")
                .map((num) => parseInt(num, 10));
            let invalidIds: number[] = [];
            for (let i = start; i <= end; i++) {
                if (String(i).length % 2 === 1) continue;
                const firstHalf = String(i).slice(0, String(i).length / 2);
                const secondHalf = String(i).slice(String(i).length / 2);
                if (firstHalf === secondHalf) {
                    invalidIds.push(i);
                }
            }
            invalidIdsSum += invalidIds.reduce((a, b) => a + b, 0);
        });
        answer = invalidIdsSum;
    });
</script>

<main>
    <textarea bind:value={input}></textarea>
    <p>
        Ranges: {rangeCount} <br />
        Invalid IDs: {answer}
    </p>
</main>

<style>
    textarea {
        resize: vertical;
    }
</style>
