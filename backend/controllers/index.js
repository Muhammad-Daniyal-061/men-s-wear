function minStepsTab(n) {
    const dp = new Array(n + 1).fill(0);
    const parent = new Array(n + 1).fill(0);

    dp[1] = 0;

    for (let i = 2; i <= n; i++) {
        // Start with subtracting 1
        dp[i] = dp[i - 1] + 1;
        parent[i] = i - 1;

        // If divisible by 2
        if (i % 2 === 0 && dp[i] > dp[i / 2] + 1) {
            dp[i] = dp[i / 2] + 1;
            parent[i] = i / 2;
        }

        // If divisible by 3
        if (i % 3 === 0 && dp[i] > dp[i / 3] + 1) {
            dp[i] = dp[i / 3] + 1;
            parent[i] = i / 3;
        }
    }

    // Reconstruct path
    const path = [];
    let curr = n;
    while (curr !== 1) {
        path.push(curr);
        curr = parent[curr];
    }
    path.push(1);

    return { steps: dp[n], path };
}

// Example usage:
console.log("TAB:", minStepsTab(10));
