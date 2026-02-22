# EGN Validator Script

**Script name:** `validate.js`

Лека JavaScript библиотека за валидиране на български ЕГН (EGN).

## Features

- Валидира точно 10 цифри
- Валидира дата на раждане (1800/1900/2000 логика за месеца)
- Валидира контролна цифра (checksum)
- Работи в браузър и Node.js

## Install

От npm (след publish):

```bash
npm install egn-bg-js
```

Директно от GitHub:

```bash
npm install github:MetalinvestRemko/egn
```

## Usage

### Browser

```html
<script src="./validate.js"></script>
<script>
  console.log(isValidEgn("9001010000")); // true
  console.log(validateEgnClient("9001010001")); // false
</script>
```

### Node.js

```js
require("./validate.js");

console.log(globalThis.isValidEgn("9001010000")); // true
```

## API

### `isValidEgn(egn): boolean`

Приема `string | number | null | undefined` и връща `true` при валидно ЕГН.

### `validateEgnClient(egn): boolean`

Backwards-compatible alias към `isValidEgn`.

## Development

```bash
npm test
```

## Project Structure

- `validate.js` - библиотека за валидиране
- `validate.test.js` - базови unit тестове

## License

MIT - виж `LICENSE`.

## Website

[Проверка на ЕГН](https://egn.bg)
