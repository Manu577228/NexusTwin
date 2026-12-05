import {
    compareContracts
} from '../core/contracts/SpecSync.js';

export function registerContractResolvers(resolver) {
    resolver.define('contracts:compare', ({ payload }) => {
        const before = payload?.before;
        const after = payload?.after;

        if (
            typeof before !== 'string' ||
            typeof after !== 'string' ||
            before.length > 250000 ||
            after.length > 250000
        ) {
            throw new Error('Invalid contract input');
        }

        return compareContracts(
            JSON.parse(before),
            JSON.parse(after)
        );
    });
}
