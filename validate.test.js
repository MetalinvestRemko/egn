'use strict';

require('./validate.js');
const assert = require('node:assert/strict');

const testCases = [
    { egn: '9001010000', valid: true },
    { egn: '0152311233', valid: true },
    { egn: '8822299990', valid: true },
    { egn: '9001010001', valid: false },
    { egn: '9902300000', valid: false },
    { egn: '9913990000', valid: false },
    { egn: 'abcdef1234', valid: false },
    { egn: ' 9001010000 ', valid: true },
    { egn: 9001010000, valid: true },
    { egn: null, valid: false }
];

for (const testCase of testCases) {
    assert.equal(
        globalThis.isValidEgn(testCase.egn),
        testCase.valid,
        `isValidEgn(${JSON.stringify(testCase.egn)}) should be ${testCase.valid}`
    );
    assert.equal(
        globalThis.validateEgnClient(testCase.egn),
        testCase.valid,
        `validateEgnClient(${JSON.stringify(testCase.egn)}) should be ${testCase.valid}`
    );
}

console.log(`Passed ${testCases.length} test cases.`);
