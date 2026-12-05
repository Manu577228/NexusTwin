import { simulate } from './NexusSim.js';

export function compareTimelines(graph, options) {
    const baseline = simulate(graph, {
        ...options,
        disruptions: {},
        reductions: {}
    });

    const disrupted = simulate(graph, {
        ...options,
        reductions: {}
    });

    const recovered = simulate(graph, options);

    return {
        baseline,
        disrupted,
        recovered,
        improvement: {
            recoveredDays: Number(
                (disrupted.mean - recovered.mean).toFixed(3)
            ),
            probabilityGain:
                recovered.onTimeProbability -
                disrupted.onTimeProbability
        }
    };
}
