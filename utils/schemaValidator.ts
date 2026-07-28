import Ajv, { ValidateFunction } from 'ajv';

/**
 * utils/schemaValidator.ts
 * ------------------------
 * WHY A WRAPPER AROUND ajv INSTEAD OF USING ajv DIRECTLY IN EACH TEST:
 * - Compiling a schema (`ajv.compile(schema)`) is relatively expensive;
 *   caching compiled validators here means each schema is compiled once
 *   per process, not once per test.
 * - Tests get a simple `validateAgainstSchema(schema, data)` call that
 *   throws with a readable message on failure, instead of every test file
 *   needing to know ajv's API (`validate.errors`, etc.).
 */
const ajv = new Ajv({ allErrors: true });
const compiledValidators = new Map<object, ValidateFunction>();

export function validateAgainstSchema(schema: object, data: unknown): void {
  let validate = compiledValidators.get(schema);
  if (!validate) {
    validate = ajv.compile(schema);
    compiledValidators.set(schema, validate);
  }

  const isValid = validate(data);
  if (!isValid) {
    throw new Error(
      `Schema validation failed:\n${JSON.stringify(validate.errors, null, 2)}\n` +
        `Data received:\n${JSON.stringify(data, null, 2)}`
    );
  }
}
