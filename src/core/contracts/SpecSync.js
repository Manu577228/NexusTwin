/*
 *  ╔══════════════════════════════════════════════════════════════════╗
 *  ║                                                                  ║
 *  ║   ███╗   ███╗ █████╗ ███╗   ██╗██╗   ██╗                         ║
 *  ║   ████╗ ████║██╔══██╗████╗  ██║██║   ██║                         ║
 *  ║   ██╔████╔██║███████║██╔██╗ ██║██║   ██║                         ║
 *  ║   ██║╚██╔╝██║██╔══██║██║╚██╗██║██║   ██║                         ║
 *  ║   ██║ ╚═╝ ██║██║  ██║██║ ╚████║╚██████╔╝                         ║
 *  ║   ╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝                          ║
 *  ║                                                                  ║
 *  ║                    PERSONAL PORTFOLIO                            ║
 *  ║                    Designed & Developed                          ║
 *  ║                                                                  ║
 *  ╠══════════════════════════════════════════════════════════════════╣
 *  ║                                                                  ║
 *  ║ AUTHOR    : Manu Bharadwaj                                       ║
 *  ║ GITHUB    : https://github.com/Manu577228                        ║
 *  ║ YOUTUBE   : https://www.youtube.com/@code-with-Bharadwaj         ║
 *  ║ PORTFOLIO : https://manu-bharadwaj-portfolio.vercel.app/         ║
 *  ║                                                                  ║
 *  ║ © 2026 Manu Bharadwaj. All rights reserved.                      ║
 *  ║                                                                  ║
 *  ╚══════════════════════════════════════════════════════════════════╝
 */

const methods = [
    'get', 'post', 'put', 'patch',
    'delete', 'head', 'options', 'trace'
];

function validate(spec) {
    if (
        !spec ||
        typeof spec.openapi !== 'string' ||
        !/^3\.(0|1)\./.test(spec.openapi) ||
        !spec.paths ||
        typeof spec.paths !== 'object' ||
        Array.isArray(spec.paths)
    ) {
        throw new Error('Valid OpenAPI 3.0 or 3.1 JSON required');
    }
}

function operations(spec) {
    const result = new Map();

    for (const [path, item] of Object.entries(spec.paths)) {
        for (const method of methods) {
            if (item?.[method]) {
                result.set(`${method.toUpperCase()} ${path}`, {
                    ...item[method],
                    parameters: [
                        ...(item.parameters ?? []),
                        ...(item[method].parameters ?? [])
                    ]
                });
            }
        }
    }

    return result;
}

export function compareContracts(before, after) {
    validate(before);
    validate(after);

    const oldOperations = operations(before);
    const newOperations = operations(after);

    const changes = [];

    function add(severity, rule, operation, message) {
        changes.push({
            severity,
            rule,
            operation,
            message
        });
    }

    for (const [key, oldOp] of oldOperations) {
        const newOp = newOperations.get(key);

        if (!newOp) {
            add(
                'breaking',
                'ENDPOINT_REMOVED',
                key,
                'Previously available endpoint removed'
            );

            continue;
        }

        const oldParams = new Map(
            oldOp.parameters
                .filter(p => p.name && p.in)
                .map(p => [`${p.in}:${p.name}`, p])
        );

        const newParams = new Map(
            newOp.parameters
                .filter(p => p.name && p.in)
                .map(p => [`${p.in}:${p.name}`, p])
        );

        for (const [id, param] of newParams) {
            const previous = oldParams.get(id);

            if (
                param.required === true &&
                previous?.required !== true
            ) {
                add(
                    'breaking',
                    'REQUIRED_PARAMETER',
                    key,
                    `Parameter ${id} is now required`
                );
            }

            if (
                previous?.schema?.type &&
                param.schema?.type &&
                previous.schema.type !== param.schema.type
            ) {
                add(
                    'breaking',
                    'PARAMETER_TYPE_CHANGED',
                    key,
                    `${id} changed from ` +
                    `${previous.schema.type} to ${param.schema.type}`
                );
            }
        }

        if (
            newOp.requestBody?.required === true &&
            oldOp.requestBody?.required !== true
        ) {
            add(
                'breaking',
                'REQUEST_BODY_REQUIRED',
                key,
                'Request body is now mandatory'
            );
        }

        for (const code of Object.keys(oldOp.responses ?? {})) {
            if (!Object.hasOwn(newOp.responses ?? {}, code)) {
                add(
                    'potential',
                    'RESPONSE_REMOVED',
                    key,
                    `Documented response ${code} removed`
                );
            }
        }

        const oldContent = oldOp.requestBody?.content ?? {};
        const newContent = newOp.requestBody?.content ?? {};

        for (const media of Object.keys(oldContent)) {
            if (!Object.hasOwn(newContent, media)) {
                add(
                    'breaking',
                    'REQUEST_MEDIA_REMOVED',
                    key,
                    `Request content type ${media} removed`
                );
            }
        }
    }

    for (const key of newOperations.keys()) {
        if (!oldOperations.has(key)) {
            add(
                'compatible',
                'ENDPOINT_ADDED',
                key,
                'New endpoint introduced'
            );
        }
    }

    const breaking = changes.filter(
        c => c.severity === 'breaking'
    ).length;

    const potential = changes.filter(
        c => c.severity === 'potential'
    ).length;

    return {
        previousOperations: oldOperations.size,
        currentOperations: newOperations.size,
        breaking,
        potential,
        changes,
        status:
            breaking > 0 ? 'breaking_changes_detected' :
            potential > 0 ? 'review_required' :
            'no_detected_breaking_changes',

        limitations: [
            'Only selected OpenAPI compatibility rules are checked.',
            'Referenced and nested schemas are not fully resolved.',
            'Absence of detected changes is not proof of compatibility.'
        ]
    };
}
