console.log('Hello, TeamScript!');
const readline = require("readline");

function calculate(a, b, operator) {
  if (typeof a !== "number" || typeof b !== "number" || Number.isNaN(a) || Number.isNaN(b)) {
    throw new Error("Обидва операнди мають бути коректними числами.");
  }

  switch (operator) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      if (b === 0) throw new Error("Ділення на нуль неможливе.");
      return a / b;
    case "**":
      return a ** b;
    case "%":
      if (b === 0) throw new Error("Ділення на нуль неможливе.");
      return a % b;
    default:
      throw new Error(`Невідома операція: '${operator}'`);
  }
}

function formatResult(value) {
  if (Number.isInteger(value)) return String(value);
  return String(Number(value.toFixed(8)));
}

function startCliCalculator() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log("Калькулятор JS (+, -, *, /, **, %). Введіть 'q' для виходу.");

  const ask = () => {
    rl.question("\nВведіть вираз (наприклад, 12.5 * 4): ", (rawInput) => {
      const trimmed = rawInput.trim();
      if (trimmed.toLowerCase() === "q") {
        console.log("Роботу завершено.");
        rl.close();
        return;
      }

      const parts = trimmed.split(/\s+/);
      if (parts.length !== 3) {
        console.log("Помилка формату. Використовуйте: число оператор число (наприклад, 8 / 2)");
        return ask();
      }

      const [num1Str, op, num2Str] = parts;
      const num1 = Number(num1Str.replace(",", "."));
      const num2 = Number(num2Str.replace(",", "."));

      try {
        const result = calculate(num1, num2, op);
        console.log(`Результат: ${formatResult(result)}`);
      } catch (err) {
        console.log(`Помилка: ${err.message}`);
      }

      ask();
    });
  };

  ask();
}

startCliCalculator();console.log('Hello, TeamScript!');
const readline = require("readline");

function calculate(a, b, operator) {
  if (typeof a !== "number" || typeof b !== "number" || Number.isNaN(a) || Number.isNaN(b)) {
    throw new Error("Обидва операнди мають бути коректними числами.");
  }

  switch (operator) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      if (b === 0) throw new Error("Ділення на нуль неможливе.");
      return a / b;
    case "**":
      return a ** b;
    case "%":
      if (b === 0) throw new Error("Ділення на нуль неможливе.");
      return a % b;
    default:
      throw new Error(`Невідома операція: '${operator}'`);
  }
}

function formatResult(value) {
  if (Number.isInteger(value)) return String(value);
  return String(Number(value.toFixed(8)));
}

function startCliCalculator() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log("Калькулятор JS (+, -, *, /, **, %). Введіть 'q' для виходу.");

  const ask = () => {
    rl.question("\nВведіть вираз (наприклад, 12.5 * 4): ", (rawInput) => {
      const trimmed = rawInput.trim();
      if (trimmed.toLowerCase() === "q") {
        console.log("Роботу завершено.");
        rl.close();
        return;
      }

      const parts = trimmed.split(/\s+/);
      if (parts.length !== 3) {
        console.log("Помилка формату. Використовуйте: число оператор число (наприклад, 8 / 2)");
        return ask();
      }

      const [num1Str, op, num2Str] = parts;
      const num1 = Number(num1Str.replace(",", "."));
      const num2 = Number(num2Str.replace(",", "."));

      try {
        const result = calculate(num1, num2, op);
        console.log(`Результат: ${formatResult(result)}`);
      } catch (err) {
        console.log(`Помилка: ${err.message}`);
      }

      ask();
    });
  };

  ask();
}

startCliCalculator();