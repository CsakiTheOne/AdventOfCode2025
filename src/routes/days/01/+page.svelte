<script>
    let input = $state("");
    let lastNumber = $state(50);
    let answer = $state(0);
    let answerPartTwo = $state(0);

    $effect(() => {
        let selectedNumber = 50;
        let zeroesCount = 0;
        let partTwoZeroesCount = 0;
        let lines = input.split("\n").filter((line) => line.trim() !== "");
        lines.forEach((line) => {
            const [direction, ...amountDigits] = line.split("");
            let amount = parseInt(amountDigits.join(""), 10);

            if (direction === "L") {
                while (amount > 0) {
                    selectedNumber--;
                    amount--;
                    if (selectedNumber < 0) {
                        selectedNumber += 100;
                    }
                    if (selectedNumber === 0) {
                        partTwoZeroesCount++;
                    }
                }
            } else if (direction === "R") {
                while (amount > 0) {
                    selectedNumber++;
                    amount--;
                    if (selectedNumber > 99) {
                        selectedNumber -= 100;
                    }
                    if (selectedNumber === 0) {
                        partTwoZeroesCount++;
                    }
                }
            }

            if (selectedNumber === 0) {
                zeroesCount++;
            }
        });
        lastNumber = selectedNumber;
        answer = zeroesCount;
        answerPartTwo = partTwoZeroesCount;
    });
</script>

<main>
    <textarea bind:value={input}></textarea>

    <div>
        <div class="dial" style="rotate: {lastNumber * 3.6}deg;"></div>
        <p>
            Part1: {answer} <br />
            Part2: {answerPartTwo}
        </p>
    </div>
</main>

<style>
    main {
        display: flex;
        flex-direction: row;
        gap: var(--spacing);
        align-items: flex-start;
    }

    textarea {
        flex: 1;
        resize: none;
        height: 90svh;
    }

    .dial {
        width: 250px;
        aspect-ratio: 1 / 1;
        background-color: gray;
        border-radius: 50%;
        position: relative;
    }

    .dial::after {
        content: "";
        position: absolute;
        top: 8px;
        left: calc(50% - 2px);
        width: 4px;
        height: calc(250px / 2 - 8px);
        background-color: black;
        transform-origin: bottom;
    }
</style>
