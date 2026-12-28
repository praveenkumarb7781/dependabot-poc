const assert = require("assert");
const _ = require("lodash");
const app = require("./index");

assert.strictEqual(typeof app, "function");
assert.ok(_.VERSION);
console.log(`ok - lodash ${_.VERSION}, express app loads`);
